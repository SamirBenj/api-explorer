import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Pokemon } from './pokemon';
import { PokemonService } from './pokemon.service';

// Page liste : recherche, synchronisation et grille de cartes.
@Component({
  selector: 'app-pokemon-list',
  imports: [FormsModule, RouterLink],
  template: `
    <!-- Le champ envoie chaque frappe à onSearch() ; le bouton est désactivé pendant la synchro. -->
    <div class="toolbar">
      <input type="search" placeholder="Rechercher…" [ngModel]="search()" (ngModelChange)="onSearch($event)" />
      <button (click)="sync()" [disabled]="loading()">{{ loading() ? 'Synchronisation…' : 'Synchroniser' }}</button>
    </div>

    <!-- Signals : on les lit en les appelant, avec des parenthèses. -->
    @if (error()) { <p class="error">{{ error() }}</p> }
    @if (!error() && pokemons().length === 0) {
      <p class="empty">Aucune donnée. Clique sur « Synchroniser » pour importer depuis PokéAPI.</p>
    }

    <div class="grid">
      <!-- track p.id : Angular réutilise les éléments déjà affichés au lieu de tout recréer. -->
      @for (p of pokemons(); track p.id) {
        <a class="card" [routerLink]="['/pokemons', p.id]">
          <img [src]="p.imageUrl" [alt]="p.name" loading="lazy" />
          <strong>#{{ p.id }} {{ p.name }}</strong>
          <small>{{ p.types.join(' / ') }}</small>
        </a>
      }
    </div>
  `,
  styles: `
    .toolbar { display: flex; gap: .75rem; margin-bottom: 1.5rem; }
    input { flex: 1; padding: .6rem .8rem; border: 1px solid #cbd5e1; border-radius: 8px; }
    button { padding: .6rem 1rem; border: 0; border-radius: 8px; background: #2563eb; color: #fff; cursor: pointer; }
    button:disabled { opacity: .6; cursor: wait; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 1rem; }
    .card { display: flex; flex-direction: column; align-items: center; padding: 1rem; border: 1px solid #e2e8f0; border-radius: 12px; text-decoration: none; color: inherit; text-transform: capitalize; }
    .card:hover { box-shadow: 0 4px 14px rgba(0,0,0,.1); }
    .card img { width: 96px; height: 96px; }
    .card small { color: #64748b; }
    .error { color: #b91c1c; }
    .empty { color: #64748b; }
  `,
})
// État de la page, stocké dans des signals : l'affichage suit leurs changements.
export class PokemonList {
  private readonly api = inject(PokemonService);

  readonly pokemons = signal<Pokemon[]>([]);
  readonly search = signal('');
  readonly loading = signal(false);
  readonly error = signal('');

  // Chargement initial de la liste.
  constructor() {
    this.load();
  }

  // Recharge à chaque frappe. Amélioration possible : debounceTime et switchMap.
  onSearch(value: string) {
    this.search.set(value);
    this.load();
  }

  // Lance l'import puis recharge la liste.
  sync() {
    this.loading.set(true);
    this.error.set('');
    this.api.sync().subscribe({
      next: () => { this.loading.set(false); this.load(); },
      error: () => { this.loading.set(false); this.error.set('Échec de la synchronisation (backend lancé ?)'); },
    });
  }

  // Lit la liste depuis notre backend (et non depuis PokéAPI).
  private load() {
    this.api.list(this.search()).subscribe({
      next: (data) => { this.pokemons.set(data); this.error.set(''); },
      error: () => this.error.set('Impossible de joindre le backend sur http://localhost:3000'),
    });
  }
}
