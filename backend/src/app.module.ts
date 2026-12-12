import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PokemonModule } from './pokemon/pokemon.module';

// Module racine : il assemble la configuration, la base de données et les fonctionnalités.
@Module({
  imports: [
    // Charge backend/.env ; isGlobal le rend disponible dans tous les modules.
    ConfigModule.forRoot({ isGlobal: true }),
    // Connexion à PostgreSQL. 'Async' : on attend que la configuration soit chargée.
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      // Fabrique appelée par Nest ; ConfigService est fourni par injection de dépendances.
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get('DB_HOST'),
        port: Number(config.get('DB_PORT')),
        username: config.get('DB_USER'),
        password: config.get('DB_PASSWORD'),
        database: config.get('DB_NAME'),
        // Enregistre automatiquement les entités déclarées avec forFeature().
        autoLoadEntities: true,
        // ATTENTION : modifie le schéma de la base au démarrage. En production, utiliser des migrations.
        synchronize: true, // dev only: auto-create tables
      }),
    }),
    // Tout ce qui concerne les Pokémon.
    PokemonModule,
  ],
})
export class AppModule {}
