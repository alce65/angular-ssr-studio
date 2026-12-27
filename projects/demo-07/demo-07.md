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

### Stores

Creamos los elementos necesarios para trabajar con los datos de las tiendas (stores)

- el tipo de dato Store, con las propiedades necesarias para mostrar la información de cada tienda en el mapa y en la lista
- un servicio StoresRepo, que devuelve un array de stores, con los datos de cada tienda
- un json stores.json, con los datos de cada tienda, que se cargan en el servicio StoresRepo, que hemos obtenido para poder probar la aplicación, y que en un proyecto real se obtendrían de un backend

```shell
ng g s features/locations/services/stores-repo --project demo-07
ng g i features/locations/types/store --project demo-07
ng g cl features/locations/data/stores --project demo-07
```

Los interfaces

```ts
export interface Store {
  id: string;
  type: string;
  name: string;
  address: Address;
  coordinates: Coordinates;
}

interface Coordinates {
  lat: number;
  lng: number;
}

interface Address {
  streetAddressLine1: string;
  streetAddressLine2: string | null;
  streetAddressLine3: string | null;
  city: string;
  countrySubdivisionCode: string;
  countryCode: string;
  postalCode: string;
  countyCode: null;
}
```

El servicio, con su método getStores() que devuelve un ResourceRef de un array de stores, cargados desde el json stores.json:

```ts
@Service()
export class StoresRepo {

  getStores(): ResourceRef<Store[] | undefined> {
    const stores$: Observable<Store[]> = of(STORES).pipe(delay(1000));
    return rxResource<Store[], unknown>({
      stream: () => stores$
    });
  }
}
```

Subimos los cambios a GitHub con el mensaje '[demo-07] Add stores repo and stores data'

```shell
git add .
git commit -m "[demo-07] Add stores repo and stores data"
```

### Lista de stores

Creamos un nuevo componente del design system, <list> que recibe como parámetro un array de items y el componente para cada item, y los muestra en una lista, con scroll si es necesario.

```shell
ng g c core/design/list --project demo-07
```

Por cada iteración sustituye su ng-container por cada elemento del array recibido pasándole como contexto el item de la iteración

```html
<ul>
  @for (item of data(); track $index) {
    <li><ng-container 
      [ngComponentOutlet]="component()" 
      [ngComponentOutletInputs]="{ item: item }">
    </ng-container></li>
  }
</ul>
```
```ts
export class List<T> {
  readonly data = input.required<T[]>();
  readonly component = input.required<Type<unknown>>();
}
```

Para mostrar la lista de stores en la página locations-page, añadimos un componente <stores-list> que recibe como parámetro el array de stores y un componente <store-item> que muestra la información de cada store, y los muestra en una lista, usando el componente <list> del design system.

```shell
ng g c features/locations/components/stores-list --project demo-07
ng g c features/locations/components/store-item --project demo-07
```

En el componente <store-item> se recibe como parámetro el item de la iteración, que es un store.

```ts
readonly store = input.required<Store>({
    alias: 'item',
  });
```

Se usa como alias 'item' para poder usarlo en el template como store() que es más descriptivo, mientras que al usar el componente desde la lista genérica del design system,se le pasa la información como item

Se muestra su información:

```html
<hgroup>
  <h3>{{ store().name }}</h3>
  <p>{{ store().type === 'store' ? 'S' : '0' }}</p>
</hgroup>
<section>
  @let address = store().address;
  @if (address.streetAddressLine1) {
    <small>{{ store().address.streetAddressLine1 }}</small>
  }
  @if (address.streetAddressLine2) {
    <small>{{ store().address.streetAddressLine2 }}</small>
  }
  @if (address.streetAddressLine3) {
    <small>{{ store().address.streetAddressLine3 }}</small>
  }
  <small>
    {{ store().address.city }}, {{ store().address.countrySubdivisionCode }}
    {{ store().address.postalCode }}
  </small>
</section>
```

En el componente <stores-list> se recibe como parámetro el resource del array de stores 

- se gestionan sus estados (loading, error, success) y se muestra un mensaje de carga o error según corresponda.
- cuando ya se dispone del array de stores se pasa al componente <list> del design system, junto con el componente <store-item> que muestra la información de cada store.

```ts
  readonly storesResource = input.required<ResourceRef<Store[]>>();
  readonly component = StoreItem;
```

```html
  @if (storesResource()?.isLoading()) {
    <p>Cargando tiendas...</p>
  } @else if (storesResource()?.error()) {
    <p>Error al cargar las tiendas: {{ storesResource()?.error() }}</p>
  } @else {
    <alc-list [data]="storesResource()?.value()" [component]="component"> </alc-list>
  }
```

Subimos los cambios a GitHub con el mensaje '[demo-07] Add stores list and store item components'

```shell
git add .
git commit -m "[demo-07] Add stores list and store item components"
```