import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { Pokemon } from './pokemon.entity';

// API publique, sans clé.
const POKEAPI = 'https://pokeapi.co/api/v2';

// Forme de la réponse de PokéAPI (uniquement les champs utilisés).
interface PokeApiPokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: { type: { name: string } }[];
  sprites: { other?: { 'official-artwork'?: { front_default?: string } } };
}

// Service : la logique métier (lecture en base et synchronisation).
@Injectable()
export class PokemonService {
  // Le Repository est l'objet TypeORM qui lit et écrit dans la table.
  constructor(
    @InjectRepository(Pokemon) private readonly repo: Repository<Pokemon>,
  ) {}

  // SELECT trié par id. ILike : recherche partielle, sans tenir compte de la casse.
  findAll(search?: string): Promise<Pokemon[]> {
    return this.repo.find({
      where: search ? { name: ILike(`%${search}%`) } : {},
      order: { id: 'ASC' },
    });
  }

  // SELECT d'une ligne par sa clé primaire ; null si absente.
  findOne(id: number): Promise<Pokemon | null> {
    return this.repo.findOneBy({ id });
  }

  /** Fetch the first `limit` pokemons from PokeAPI and upsert them in Postgres. */
  async sync(limit = 50): Promise<{ synced: number }> {
    // 1) GET : la liste des Pokémon (nom et URL du détail).
    const list = await this.getJson<{ results: { url: string }[] }>(
      `${POKEAPI}/pokemon?limit=${limit}`,
    );
    // 2) GET : tous les détails en parallèle. Un seul échec fait échouer l'ensemble.
    const details = await Promise.all(
      list.results.map((r) => this.getJson<PokeApiPokemon>(r.url)),
    );
    // 3) Conversion au format de notre table. create() n'écrit RIEN en base.
    const entities = details.map((d) =>
      this.repo.create({
        id: d.id,
        name: d.name,
        height: d.height,
        weight: d.weight,
        types: d.types.map((t) => t.type.name),
        imageUrl: d.sprites.other?.['official-artwork']?.front_default ?? '',
      }),
    );
    // 4) Écriture : insertion si l'id est nouveau, mise à jour sinon (pas de doublon).
    await this.repo.save(entities);
    return { synced: entities.length };
  }

  // Petit utilitaire : GET + contrôle du statut + lecture du JSON.
  // fetch ne lève pas d'erreur sur un 404 ou un 500, d'où le test de res.ok.
  private async getJson<T>(url: string): Promise<T> {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`PokeAPI ${res.status} on ${url}`);
    return (await res.json()) as T;
  }
}
