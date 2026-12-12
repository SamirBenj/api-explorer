import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PokemonController } from './pokemon.controller';
import { Pokemon } from './pokemon.entity';
import { PokemonService } from './pokemon.service';

// Module de la fonctionnalité Pokémon : contrôleur, service et accès à la table.
@Module({
  // Rend le Repository<Pokemon> injectable dans le service.
  imports: [TypeOrmModule.forFeature([Pokemon])],
  controllers: [PokemonController],
  providers: [PokemonService],
})
export class PokemonModule {}
