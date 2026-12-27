# Demo-07 - Localizaciones con Google Maps.

Integración de GoogleMaps en Angular Studio. Se añade una lista de localizaciones que se muestran en un mapa de Google Maps. Al hacer clic en cada localización se muestra un popup con información de la misma.

Nota: en el workspace ya esta instalado el linter angular-eslint y Angular Aria.

```shell
ng g app demo-07 --style css --ssr=false -t -s -p alc
```

Se añade un fichero demo-07.md con la información del proyecto demo-07 

Se añade un nuevo commit con el mensaje '[demo-07] Add initial project'

```shell
git add .
git commit -m "[demo-07] Add initial project"
```

Se sustituyen `src` y `public` por las correspondiente carpetas `src` y `public` del proyecto demo-03-rwd, para poder usar los componentes y servicios ya creados en el proyecto demo-03-rwd.


- Se eliminan las features form, dashboard y lands y sus correspondientes rutas.
- Se sustituye 'demo 03' por 'demo 06' en los ficheros en los que aparezca (index.html, app.ts, home-page)
- Se re-ejecuta la instalación de los environments, para que se actualice angular.json: `ng g environments --project demo-07`

Se añade un nuevo commit con el mensaje '[demo-07] Add and modify src from demo-03-rwd'
  
```shell
git add .
git commit -m "[demo-07] Add and modify src from demo-03-rwd"
```

## Página locations inicial

Se añade una nueva página, para poder probar la navegación, mediante el comando:

```shell
ng g c features/locations/locations-page --flat --project demo-07
```

Se ajustan las características de las páginas:

- export default
- propiedad title()
- stylesUrl: pages.css

Se añaden las rutas correspondientes en el fichero app-routing.ts

```ts
export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () => import('./features/home/home-page'),
    title: 'Home'
      data: {
      label: 'Locations',
    },
  },
  {
    path: 'locations',
    loadComponent: () => import('./features/locations/locations-page'),
    title: 'Localizaciones'
  }
  ...
```

Se añaden las secciones que contendrán los mapas y la lista, con su disposición responsive:

```html
  <div class="main-container">
    <section class="map-container">
      <p>Lista de localizaciones</p>
    </section>
    <section class="list-container">
      <p>Mapa</p> 
    </section>
  </div>
```

- en mobile, el mapa se muestra arriba y la lista abajo
- en desktop, la lista se muestra a la izquierda y el mapa a la derecha

```css
.main-container {
  display: flex;
  flex-direction: column-reverse;
  gap: 1rem;
  align-items: center;
  justify-content: center;
  width: 100%;
}
.map-container,
.list-container {
  width: 100%;
  height: 400px;
  max-width: 800px;
  border: 1px solid var(--gray-400);
  background-color: var(--gray-100);
}

@media (width >= 780px) {
  .main-container {
    display: grid;
    grid-template-columns: minmax(250px, 1fr) 2fr;
    gap: 1rem;
  }
}
```

Se añade un nuevo commit con el mensaje '[demo-07] Add locations page'

```shell
git add .
git commit -m "[demo-07] Add locations page"
```

## Google Maps

### Clave de API de Google Maps y entorno de Angular

Obtenemos una clave de API de Google Maps en la plataforma de [Google Cloud - Maps](https://console.cloud.google.com/google/maps-apis/), y la guardamos en el fichero .env. 

Guardamos la clave de API en el archivo .env en la raíz usando el prefijo obligatorio NG_APP_

```env
NG_APP_GOOGLE_MAPS_API_KEY=<YOUR_API_KEY>
```

Para poder usar .env en Angular, añadimos la librería @ngx-env/builder, que integra dotenv en el proceso de construcción de Angular y los tipos de node

```shell
ng add @ngx-env/builder --project demo-07cls
```

Este comando instalará la dependencia necesaria, ajustará los builders de la aplicación y generará los tipos de entorno dentro de env.d.ts. Este fichero debe moverse a la carpeta src del proyecto y en el mismo añadimos la variable creada para la clave de API de Google Maps, con el prefijo obligatorio NG_APP_, y su tipo de dato string:

```ts
  readonly NG_APP_GOOGLE_MAPS_API_KEY: string;
```

Detalles en [Managing environment variables in Angular apps](https://dev.to/dimeloper/managing-environment-variables-in-angular-apps-14gn)


La incorporamos en el proyecto demo-07, en los ficheros de environment.ts y environment.prod.ts, para poder usarla en el código de la aplicación, con import.meta.env.NG_APP_API_URL o usando process.env.NG_APP_API_URL según la versión de Angular.

```ts
// environment.ts
export const environment = {
  production: false,
  googleMapsApiKey: import.meta.env.NG_APP_GOOGLE_MAPS_API_KEY
};

// environment.prod.ts
export const environment = {
  production: true,
  googleMapsApiKey: import.meta.env.NG_APP_GOOGLE_MAPS_API_KEY
};
```

### Librerías de Google Maps para Angular

Instalamos el módulo de Google Maps para Angular, @angular/google-maps

```shell
ng add @angular/google-maps
## en este caso equivale a npm install @angular/google-maps
```

Instalamos la librería de Google Maps Loader para poder usar los mapas en Angular Studio, @googlemaps/js-api-loader

```shell
npm install @googlemaps/js-api-loader
```

Subimos los cambios a GitHub con el mensaje '[demo-07] Add Google Maps API key and libraries'

```shell
git add .
git commit -m "[demo-07] Add Google Maps API key and libraries"
```

### Configuración y uso de Google Maps en Angular Studio

En el fichero main.ts, añadimos la configuración de Google Maps, usando la clave de API guardada en el fichero .env y el entorno de Angular:

```ts
import { environment } from './environments/environment';
import { setOptions } from '@googlemaps/js-api-loader';

setOptions({
  key: environment.googleMapsApiKey,
  v: 'weekly',
  language: 'es',
  region: 'ES',
});
```

De esta forma NO es necesario añadir la librería de Google Maps en el index.html, ya que se carga automáticamente al iniciar la aplicación de Angular.

Para comprobar que funciona correctamente, añadimos un mapa de Google Maps en la página locations-page, usando el componente <google-map> de @angular/google-maps.

```html
 <google-map height="100%" width="100%" [center]="center()" [zoom]="zoom()" />
 ```

Como ejemplo, añadimos un mapa centrado en Madrid, con zoom 12 y un marcador en la misma posición:

 ```ts
import { GoogleMap } from '@angular/google-maps';

const MADRID_COORDS: google.maps.LatLngLiteral = { lat: 40.416775, lng: -3.70379 };

export default class LocationsPage {
  ...
  protected readonly center = signal< google.maps.LatLngLiteral>(MADRID_COORDS);
  protected readonly zoom = signal(12);
}
```

Subimos los cambios a GitHub con el mensaje '[demo-07] Add Google Maps to locations page'

```shell
git add .
git commit -m "[demo-07] Add Google Maps to locations page"
```
