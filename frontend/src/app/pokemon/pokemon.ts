// Forme d'un Pokémon renvoyé par le backend. À garder alignée avec l'entité côté serveur.
export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: string[];
  imageUrl: string;
}
