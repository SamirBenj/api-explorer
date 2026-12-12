# API Explorer

Application full-stack pédagogique : elle importe des Pokémon depuis [PokéAPI](https://pokeapi.co) (ouverte, sans clé), les enregistre dans PostgreSQL et les affiche avec recherche et page de détail.

**Préparer un entretien :** [docs/guide-entretien.pdf](docs/guide-entretien.pdf) (architecture, notions, questions/réponses, exercices).

## Stack

| Partie | Technologie | Port |
|---|---|---|
| Frontend | Angular 21 (standalone, signals) | 4200 |
| Backend | NestJS 11 + TypeORM | 3000 |
| Base de données | PostgreSQL 16 (Docker) | 5432 |

## Architecture

```text
Navigateur                 Serveur                   Stockage
Angular (:4200)  --HTTP--> NestJS (:3000)  --SQL-->  PostgreSQL (:5432)
                              |
                              +--HTTPS--> PokéAPI (seulement lors de la synchro)
```

L'affichage lit toujours PostgreSQL. PokéAPI n'est appelée que lorsqu'on synchronise.

## Prérequis

- [Node.js](https://nodejs.org) 22.13 ou plus récent (LTS 22 ou 24) et npm
- [Docker Desktop](https://www.docker.com/products/docker-desktop/), démarré
- Ports 3000, 4200 et 5432 libres

## Installation (une seule fois)

```bash
git clone https://github.com/SamirBenj/api-explorer.git
cd api-explorer
cp backend/.env.example backend/.env
(cd backend && npm ci)
(cd frontend && npm ci)
```

## Lancement

1. Base de données, depuis la racine :

```bash
docker compose up -d
```

2. Backend, dans un premier terminal :

```bash
cd backend && npm run start:dev
```

3. Frontend, dans un second terminal :

```bash
cd frontend && npm start
```

4. Ouvrir <http://localhost:4200> et cliquer sur « Synchroniser ».

## API

| Méthode et route | Rôle | Réponses |
|---|---|---|
| `POST /sync?limit=50` | Importe depuis PokéAPI (50 par défaut, 151 maximum) | `{ "synced": 50 }` |
| `GET /pokemons?search=char` | Liste triée par id, recherche facultative | `200` |
| `GET /pokemons/:id` | Détail d'un Pokémon | `200`, `400` id invalide, `404` absent |

```bash
curl -X POST "http://localhost:3000/sync?limit=20"
curl "http://localhost:3000/pokemons?search=char"
curl "http://localhost:3000/pokemons/4"
```

## Structure

```text
backend/src/
  main.ts                 démarrage, CORS
  app.module.ts           configuration et connexion à la base
  pokemon/
    pokemon.controller.ts routes HTTP
    pokemon.service.ts    logique : lecture et synchronisation
    pokemon.entity.ts     table PostgreSQL
    pokemon.module.ts     assemblage
frontend/src/app/
  app.ts                  composant racine
  app.routes.ts           pages
  app.config.ts           routeur et HttpClient
  pokemon/
    pokemon.service.ts    appels au backend
    pokemon-list.ts       liste, recherche, synchronisation
    pokemon-detail.ts     fiche détail
    pokemon.ts            type Pokemon
docs/                     guide d'entretien (PDF et source HTML)
docker-compose.yml        PostgreSQL
```

## Par où commencer la lecture du code

Suivre le clic sur « Synchroniser » :
`pokemon-list.ts` → `pokemon.service.ts` (frontend) → `pokemon.controller.ts` → `pokemon.service.ts` (backend) → `pokemon.entity.ts`.

## Voir les données dans PostgreSQL

```bash
docker compose exec db psql -U postgres -d api_explorer -c "SELECT id, name, types FROM pokemon ORDER BY id LIMIT 10;"
```

## Dépannage

| Symptôme | Cause probable |
|---|---|
| « Impossible de joindre le backend » | Le backend n'est pas lancé. |
| `ECONNREFUSED ...:5432` | Docker ou le conteneur n'est pas démarré. |
| Erreur d'authentification PostgreSQL | `backend/.env` absent, ou un autre PostgreSQL occupe le port 5432. |
| Page vide | Normal au premier lancement : cliquer sur « Synchroniser ». |

## Arrêter

`Ctrl+C` dans les deux terminaux, puis :

```bash
docker compose down
```

Les données sont conservées dans le volume `pgdata`. Ajouter `-v` les **supprime définitivement**.

## Limites connues

Projet pédagogique, pas prêt pour la production : `synchronize: true`, pas d'authentification, validation minimale de `limit`, adresse de l'API écrite en dur, aucun test automatisé (les scripts `npm test` n'ont donc rien à exécuter). Le [guide](docs/guide-entretien.pdf) explique comment améliorer chaque point.

## Licence

[MIT](LICENSE). Données et images : [PokéAPI](https://pokeapi.co). Pokémon est une marque de ses propriétaires ; ce projet n'y est pas affilié.
