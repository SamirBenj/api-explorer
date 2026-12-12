import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';

// Configuration globale de l'application Angular.
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Rend HttpClient injectable (appels à l'API).
    provideHttpClient(),
    // withComponentInputBinding : le paramètre ':id' de l'URL arrive dans l'input 'id' du composant.
    provideRouter(routes, withComponentInputBinding()),
  ],
};
