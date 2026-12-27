import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

import { environment } from './environments/environment';
import { setOptions } from '@googlemaps/js-api-loader';

setOptions({
  key: environment.googleMapsApiKey,
  v: 'weekly',
  language: 'es',
  region: 'ES',
});

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
