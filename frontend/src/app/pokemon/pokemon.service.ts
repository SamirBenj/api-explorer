import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Pokemon } from './pokemon';

// Adresse du backend, écrite en dur (à mettre dans un fichier d'environnement en production).
const API = 'http://localhost:3000';

// Seul endroit du frontend qui parle au backend. providedIn 'root' : une seule instance.
@Injectable({ providedIn: 'root' })
export class PokemonService {
  private readonly http = inject(HttpClient);

  // Les méthodes renvoient des Observables : la requête part seulement au subscribe().
  list(search = ''): Observable<Pokemon[]> {
    return this.http.get<Pokemon[]>(`${API}/pokemons`, { params: search ? { search } : {} });
  }

  get(id: number): Observable<Pokemon> {
    return this.http.get<Pokemon>(`${API}/pokemons/${id}`);
  }

  // Demande au backend d'importer les données depuis PokéAPI.
  sync(limit = 50): Observable<{ synced: number }> {
    return this.http.post<{ synced: number }>(`${API}/sync`, null, { params: { limit } });
  }
}
