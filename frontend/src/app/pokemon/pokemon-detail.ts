import { Component, inject, input, numberAttribute, signal, effect } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Pokemon } from './pokemon';
import { PokemonService } from './pokemon.service';

// Page détail d'un Pokémon.
@Component({
  selector: 'app-pokemon-detail',
  imports: [RouterLink],
  template: `
    <a routerLink="/pokemons">← Retour</a>
    @if (error()) {
      <p class="error">{{ error() }}</p>
    } @else if (pokemon(); as p) {
      <section>
        <img [src]="p.imageUrl" [alt]="p.name" />
        <div>
          <h1>#{{ p.id }} {{ p.name }}</h1>
          <p>Types : {{ p.types.join(', ') }}</p>
          <!-- PokéAPI donne des décimètres et des hectogrammes : on divise par 10. -->
          <p>Taille : {{ p.height / 10 }} m</p>
          <p>Poids : {{ p.weight / 10 }} kg</p>
        </div>
      </section>
    }
  `,
  styles: `
    section { display: flex; gap: 2rem; align-items: center; margin-top: 1rem; }
    img { width: 240px; height: 240px; }
    h1 { text-transform: capitalize; }
    .error { color: #b91c1c; }
  `,
})
export class PokemonDetail {
  private readonly api = inject(PokemonService);

  // Rempli par le routeur depuis l'URL ; numberAttribute convertit le texte en nombre.
  readonly id = input.required({ transform: numberAttribute });
  readonly pokemon = signal<Pokemon | null>(null);
  readonly error = signal('');

  constructor() {
    // effect : relancé quand un signal lu à l'intérieur (ici id) change.
    effect(() => {
      this.api.get(this.id()).subscribe({
        next: (p) => this.pokemon.set(p),
        error: () => this.error.set('Pokémon introuvable.'),
      });
    });
  }
}
