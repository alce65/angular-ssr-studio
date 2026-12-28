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

La versión más parecida a la consulta de una API sería usando directamente httpResource

- contra el fichero JSON 
- siempre que este estuviera en al carpeta public
- No permitiría añadir el delay de forma sencilla 
  
 ```ts 
getStoresMockApi() {
  return httpResource<Store[]>(() => './stores.json', {
    defaultValue: [],
  });
}
```

Subimos los cambios a GitHub con el mensaje '[demo-07] Add stores repo and stores data'

```shell
git add .
git commit -m "[demo-07] Add stores repo and stores data"
```

### Lista de stores

#### Componente List del design system

Creamos un nuevo **componente List** del design system, <list> que recibe como parámetro un array de items y el componente para cada item, y los muestra en una lista, con scroll si es necesario.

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

#### Componente StoreItem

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

#### Componente StoresList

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

### CurrentStore como estado compartido

#### Servicio de estado compartido

Para gestionar el store actual, creamos un **servicio de estado** compartido, `CurrentStoreService`, que permite establecer y obtener el store actual.  

```shell
ng g s features/locations/services/stores-state --project demo-07
```

Se limita a incorporar 

- un ResourceRef de la lista de stores, que se obtiene del servicio StoresRepo y se expone como readonly (`storesResource`).
- un signal que contiene el store actual, expuesto como readonly (`currentStore`) y un método para establecer el store actual.

```ts
@Service()
export class StoresState {
  readonly #storesRepo = inject(StoresRepo);
  readonly #storesResource = this.#storesRepo.getStores();
  readonly #currentStore = signal<Store | null>(null);

  public readonly storesResource = this.#storesResource.asReadonly();
  public readonly currentStore = this.#currentStore.asReadonly();

  setCurrentStore(store: Store | null) {
    console.log('StoresState: setCurrentStore', store);
    this.#currentStore.set(store);
  }
}
```

#### Cambios en los componentes StoreItem

El componente **StoreItem** 

- tiene una señal computada isCurrentStore que indica si el store del item es es store seleccionado como currentStore en el servicio StoresState
- puede usar este valor para aplicar una clase CSS 'selected' al elemento de la lista si es el store actual

```ts
  readonly isCurrentStore = computed(() => 
    this.#state.currentStore()?.id === this.store()?.id);
```

- define al manejador de eventos click en el host del componente, para que se ejecute cuando se haga clic en cualquier parte del componente.

```ts
@Component({
host: {
    '(click)': 'changeCurrentStore();',
  },
```

- cuando se hace clic en el elemento de la lista llama al método `setCurrentStore` del servicio StoresState pasando como parámetro el store correspondiente.

```ts
  changeCurrentStore() {
    console.log('StoreItem: changeCurrentStore', this.store());
    this.#state.setCurrentStore(this.store());
  }
```

#### Cambios en los componentes StoresList

El componente **StoresList** obtiene directamente del servicio StoresState el Resouurce de los stores y el store actual

```ts
  readonly storesResource = this.#state.storesResource;
  readonly #currentStore = this.#storesState.currentStore;
```

En el hook afterRenderEffect se suscribe a los cambios del store actual (currentStore), y cuando cambia el store actual, llama al método `setSelectedIndex` del componente <list> para actualizar la lista y hacer scroll hasta el elemento correspondiente.

```ts
  readonly list = viewChild(List);

  constructor() {
    afterRenderEffect(() => {
      console.log('StoresList: scrollList', this.#currentStore());
      if (!this.#currentStore()) {
        return;
      }
      console.log('StoresList: scrollList', this.#storesState.currentStore());

      const index = this.storesResource
        .value()
        .findIndex((store) => store.id === this.#currentStore()!.id);

      if (index !== -1) {
        this.list()?.setSelectedIndex(index);
      }
    });
  }
```

#### Cambios en el componente List

El componente **List** del design system incorpora un método para responder al elemento seleccionado, `setSelectedIndex(index: number)`, que:

- hace scroll hasta él
- actualiza la signal selectedIndex al index del elemento seleccionado


```ts
  private readonly items = viewChildren<ElementRef<HTMLLIElement>>('itemRef');

  setSelectedIndex(index: number) {
    this.selectedIndex.set(index);
    const item = this.items()[index]?.nativeElement;
    item.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
    });
  }
```

En el template aplica la clase CSS 'selected' al elemento con ese index

```html
<li #itemRef [class.selected]="$index === selectedIndex()">
```

#### Cambios en la página LocationsPage

La página **locations-page** se limita a mostrar los componentes <stores-list> y <stores-map>, sin pasarles parámetros sobre los stores, ya que ambos obtienen la información del servicio StoresState. El segundo de ellos le pasa al store-map el centro del mapa, que es el store actual si existe, o Madrid si no hay store seleccionado.

```ts
 protected readonly center = signal<google.maps.LatLngLiteral>(MADRID_COORDS);
```

#### Componente StoresMap

Para el mapa de Google Maps, se añade un nuevo componente StoresMap:

```shell
ng g c features/locations/components/stores-map --project demo-07
```

- Se definen las opciones del mapa, con el centro, el zoom y el ID de Mapa creado en la plataforma de Google Maps, y se pasa al componente <google-map> como parámetro [options].

```ts
  protected readonly mapOptions = computed<google.maps.MapOptions>(() => {
    return {
      center: this.center(),
      zoom: 15,
      mapId: '2bb898aee4dea790ea5cdbe4',
    };
  });
```

- Se utiliza el componente <google-map> de @angular/google-maps 

```html
<google-map height="100%" width="100%" [options]="mapOptions()">
</google-map>
```

- Se definen las opciones de los marcadores, de momento con un icono genérico por defecto, sobre el que se puede hacer clic y que no se puede desplazar

```ts
  protected readonly advancedMarkerOptions: google.maps.marker.AdvancedMarkerElementOptions = {
    // icon: {
    //   url: 'https://maps.gstatic.com/mapfiles/api-3/images/spotlight-poi2.png',
    //   scaledSize: new google.maps.Size(30, 30),
    // },
    gmpDraggable: false,
    gmpClickable: true,
  };
```

- De forma declarativa, se itera sobre el array de stores y se crea un marcador para cada uno de ellos, usando el componente <map-advanced-marker> de @angular/google-maps, pasando como parámetros la posición y las opciones del marcador.

```html
  @let stores = storesResource.value() || [];
  @for (store of stores; track store.id) {
    <map-advanced-marker
      [position]="store.coordinates"
      [options]="advancedMarkerOptions"
      (mapClick)="onMarkerClick(store)"
      >
    </map-advanced-marker>
  }
```

El método onMarkerClick se ejecuta cuando se hace clic en un marcador.

En ese método se utiliza el servicio StoresState para establecer el store actual

```ts
  onMarkerClick(store: Store) {
    this.#storesState.setCurrentStore(store);
    console.log('Click => current store:', this.#storesState.currentStore());
  }
```

Para centrar el mapa en el store actual, 

- se renombre el input como `initialCenter` para indicar que es el centro inicial del mapa, y no se actualiza cuando cambia el store actual
- se crea una señal computada `center` que devuelve las coordenadas del store actual si existe, o el centro inicial si no hay store seleccionado 

```ts
  protected readonly currentStore = this.#storesState.currentStore;
  readonly initialCenter = input.required<google.maps.LatLngLiteral>();

  readonly center = computed<google.maps.LatLngLiteral>(() => {
    if (this.currentStore()) {
      return this.currentStore()!.coordinates;
    }
    return this.initialCenter();
  });
```

Para cambiar el aspecto del marcador del store actual, en el HTML se añade un content en las propiedades del marcador, apuntando al método setMarkerContent(store) que devuelve un elemento HTML con el contenido del marcador, que puede ser un icono diferente para el store actual.

```html
  <map-advanced-marker
    [position]="store.coordinates"
    [options]="advancedMarkerOptions"
    [content]="setMarkerContent(store)"
    (mapClick)="onMarkerClick(store)"
  />
```
```ts
  protected setMarkerContent(store: Store) {
    if (this.currentStore()?.id === store.id) {
      const flag = 'https://maps.gstatic.com/mapfiles/api-3/images/spotlight-poi2_hdpi.png';
      const img = document.createElement('img');
      img.src = flag;
      img.style.width = '3rem';
      img.style.height = '3rem';
      img.style.objectFit = 'cover';
      img.style.borderRadius = '50%';
      img.style.border = '2px solid #4285F4';
      img.style.boxShadow = '0 0 10px rgba(0, 0, 0, 0.5)';
      return img;
    }
    return null;
  }
```

Añadimos una ventana de información que aparece asociada al marcador activo, cuando se haga click en el o se haya seleccionado en la lista.

Usamos el componente <map-info-window> de @angular/google-maps, que se incluye de forma declarativa en el <google-map> y muestra el nombre del store actual.

```html
  <google-map ...>
      ...
    <map-info-window>
      <h3>{{ currentStore()?.name }}</h3>
    </map-info-window>
  </google-map>
```

Desde el componente se derinen referencias a los elementos del mapa y de la ventana de información, usando viewChild y viewChildren, para poder abrir la ventana de información asociada al marcador activo.

```ts
  protected readonly mapRef = viewChild<GoogleMap>(GoogleMap);
  protected readonly infoWindowRef = viewChild.required<MapInfoWindow>(MapInfoWindow);
  protected readonly markerRefList = viewChildren<MapAdvancedMarker>(MapAdvancedMarker);
```

Para que la info aparezca asociada al marcador activo, en el hook afterRenderEffect se comprueba si hay un store actual y se abre la ventana de información asociada al marcador correspondiente.

```ts
afterRenderEffect(() => {
  if (!this.currentStore()) {
    return
  }
  console.log('Change Marker Info');

  const index = this.storesResource
    .value()
    ?.findIndex((store) => store.id === this.currentStore()?.id);
  const marker = this.markerRefList()[index];
  console.log(marker);
  if (marker) {
    this.infoWindowRef().open(marker);
  }
});
```

En lugar de definir de forma declarativa el contenido, podríamos incluir el contenido como 3º argumento de open(), en forma de string o de Element.

Subimos los cambios a GitHub con el mensaje '[demo-07] Add stores map component'

```shell
git add .
git commit -m "[demo-07] Add state service and stores map component"
```

### Últimos detalles

A partir del incorporado en google maps, se puede añadir un botón de pantaslla coompletea para la versión mobile de la lista de stores

Creamos el componente <fullscreen-button>

```shell
ng g c features/locations/components/full-screen-button --project demo-07
```

```html
  <button
    draggable="false"
    aria-label="Cambiar a la vista en pantalla completa"
    title="Cambiar a la vista en pantalla completa"
    type="button"
    aria-pressed="false"
  >
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path fill="currentColor"...>
    </svg>
  </button>
```

El componente se incorpora en la página locations-page, y se muestra solo en mobile, con posición absoluta en la esquina superior derecha del mapa.

```html
  <alc-full-screen-button class="mobile" (click)="showModal()" />
```

Junto cao el añadimos el componente modal deisponible en el design system, <alc-modal> para mostrar la lista de stores en pantalla completa, cuando se haga clic en el botón de pantalla completa.

```html
    <alc-modal type="full" [(isOpen)]="openModal" (click)="openModal.set(false)">
      <alc-stores-list />
    </alc-modal>
```

Se realizan diversos ajustes en el CSS de la página locations-page para que se muestre correctamente en mobile y desktop, y se añaden estilos al botón de pantalla completa.

En el modal 

- se añade el tipo 'full' para que ocupe toda la pantalla
- se utilizan variables de css viculadas al host y la clase full

```css
  :host {
    --max-width: 60%;
  }
  :host(.full) {
    --max-width: 100%;
  }
  :host(.full) dialog[open] {
    width: 100%;
  }
```

Mediante la propiedad host del decorador del componente Modal, se añade la clase full al host del componente cuando el tipo es 'full'

```ts
@Component({
  ...
  host: {
      '[class.full]': 'type() === "full"',
    },
})
export class Modal 
```

Subimos los cambios a GitHub con el mensaje '[demo-07] Add full screen button and modal for stores list'

```shell
git add .
git commit -m "[demo-07] Add full screen button and modal for stores list"
```