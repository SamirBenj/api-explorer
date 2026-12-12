import {
  Controller,
  Get,
  NotFoundException,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { PokemonService } from './pokemon.service';

// Contrôleur : traduit les requêtes HTTP en appels au service. Pas de logique métier ici.
@Controller()
export class PokemonController {
  // Injection de dépendances : Nest crée le service et le fournit.
  constructor(private readonly service: PokemonService) {}

  // GET /pokemons?search=char : liste, avec recherche facultative.
  @Get('pokemons')
  findAll(@Query('search') search?: string) {
    return this.service.findAll(search);
  }

  // GET /pokemons/25 : un seul Pokémon.
  @Get('pokemons/:id')
  // ParseIntPipe convertit l'id en nombre et répond 400 si ce n'en est pas un.
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const pokemon = await this.service.findOne(id);
    // Absent de la base : réponse 404.
    if (!pokemon) throw new NotFoundException(`Pokemon ${id} not found`);
    return pokemon;
  }

  // POST /sync?limit=50 : importe depuis PokéAPI. POST car la requête modifie les données.
  @Post('sync')
  sync(@Query('limit') limit?: string) {
    // 50 par défaut, 151 au maximum. Limite connue : un nombre négatif n'est pas refusé.
    return this.service.sync(limit ? Math.min(Number(limit) || 50, 151) : 50);
  }
}
