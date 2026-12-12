import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

// Composant racine, standalone (pas de NgModule) : bandeau + zone des pages.
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  template: `
    <header class="top">
      <a routerLink="/pokemons">API Explorer</a>
      <span>Angular + NestJS + PostgreSQL</span>
    </header>
    <!-- router-outlet : emplacement où s'affiche la page de la route courante. -->
    <main><router-outlet /></main>
  `,
  styles: `
    .top { display: flex; gap: 1rem; align-items: baseline; padding: 1rem 2rem; background: #1e293b; color: #fff; }
    .top a { color: #fff; font-weight: 700; font-size: 1.2rem; text-decoration: none; }
    .top span { opacity: .6; font-size: .85rem; }
    main { max-width: 1000px; margin: 0 auto; padding: 1.5rem; }
  `,
})
export class App {}
