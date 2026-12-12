// Point d'entrée du backend : c'est le premier fichier exécuté.
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

// Crée l'application à partir du module racine puis démarre le serveur HTTP.
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // CORS : le navigateur bloque les appels entre deux origines différentes
  // (ici :4200 vers :3000) sauf si le serveur les autorise.
  app.enableCors({ origin: process.env.FRONTEND_URL ?? 'http://localhost:4200' });
  // Port lu dans la variable PORT, 3000 par défaut.
  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
