import { Column, Entity, PrimaryColumn } from 'typeorm';

// Entité : cette classe TypeScript décrit la table 'pokemon' de PostgreSQL.
// Une propriété décorée = une colonne.
@Entity()
export class Pokemon {
  // Clé primaire : on reprend l'id de PokéAPI (pas d'auto-incrément).
  @PrimaryColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  height: number;

  @Column()
  weight: number;

  // Tableau stocké en texte séparé par des virgules (ex. 'grass,poison').
  @Column('simple-array')
  types: string[];

  // URL de l'image seulement : le fichier image n'est pas stocké.
  @Column({ nullable: true })
  imageUrl: string;
}
