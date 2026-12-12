import { Routes } from '@angular/router';

// Routes : quelle page afficher pour quelle URL.
export const routes: Routes = [
  // La racine redirige vers la liste.
  { path: '', pathMatch: 'full', redirectTo: 'pokemons' },
  {
    // Lazy loading : le code de la page n'est téléchargé que lorsqu'on la visite.
    path: 'pokemons',
    loadComponent: () => import('./pokemon/pokemon-list').then((m) => m.PokemonList),
  },
  {
    // ':id' est un paramètre variable.
    path: 'pokemons/:id',
    loadComponent: () => import('./pokemon/pokemon-detail').then((m) => m.PokemonDetail),
  },
];
