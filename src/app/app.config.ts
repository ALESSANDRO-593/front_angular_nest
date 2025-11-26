import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { routes } from './app.routes';

// La función `ApplicationConfig` tipa correctamente el objeto de configuración.
export const appConfig: ApplicationConfig = {
  providers: [
    // 1. **Rutas:** Proporciona el enrutador y carga las rutas definidas en `app.routes`.
    provideRouter(routes),provideHttpClient(withFetch()),provideClientHydration(),importProvidersFrom(BrowserModule, BrowserAnimationsModule),
  ],
};