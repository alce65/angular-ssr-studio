# Demo-03-rwd - Responsive Web Design

- [Demo-03-rwd - Responsive Web Design](#demo-03-rwd---responsive-web-design)
  - [Referencias](#referencias)
  - [Introducción](#introducción)
  - [Inicio](#inicio)
  - [Página About inicial](#página-about-inicial)
  - [Nuevos componentes del design system](#nuevos-componentes-del-design-system)
    - [Menu mobile](#menu-mobile)
    - [Sidebar modal](#sidebar-modal)
  - [Cambios en el layout](#cambios-en-el-layout)
    - [Header y App](#header-y-app)
    - [Sidebar fixed en desktop (1024 px o más)](#sidebar-fixed-en-desktop-1024-px-o-más)
  - [About page: Imagen responsive](#about-page-imagen-responsive)
  - [Dashboard page](#dashboard-page)
  - [Formulario responsive](#formulario-responsive)
  - [Auth feature](#auth-feature)
    - [Auth store and user icon](#auth-store-and-user-icon)
    - [Login, Register \& Profile pages](#login-register--profile-pages)
  - [Lands feature: imágenes](#lands-feature-imágenes)
    - [Lands page](#lands-page)
    - [Details page](#details-page)
    - [Componente carrusel](#componente-carrusel)

## Referencias

- [Angular 15: Responsive Images with NgOptimizedImage, provideHttpClient, Directive Composition API](https://www.youtube.com/watch?v=4Mkm0Z9RGR0) video en YouTube de **Rainer Hahnekamp** del 8/02/2023, Exhaustivo análisis practico de la nueva directiva NgOptimizedImage...

- [Introduction to NgOptimizedImage: Enhancing Performance and UX in Angular - Sonu Kapoor, GDE](https://www.youtube.com/watch?v=M_Rihr8zRnQ) video en YouTube de **Angular Love** del 08/07/2025. Exhaustiva revisión teórica de la nueva directiva NgOptimizedImage.

- [Effortless Image Optimization with OptimizedImage — Gérôme Grignon, Frontend Software Engineer](https://www.youtube.com/watch?v=dpR6WngPNzg) video en YouTube de **Angular Love** del 20/12/2024

- [Transiciones de animación en RUTAS en Angular 17 (withViewTransitions)](https://www.youtube.com/watch?v=FZJRMRWs7jc&list=PL_9MDdjVuFjFUgQu_JDAWfiROWzLbzbdD&index=7) video en YouTube de Dominicode del 07/02/2024. Explicación de la nueva API de transiciones de animación entre rutas en Angular 17.

## Introducción

En los siguientes elementos de angular se afronta el aprendizaje de los siguientes conceptos:

- Rutas y rutas anidadas (loadChildren)
- Componentes funcionando com páginas
- Instalación y uso de environments
- Concepto de design system y reutilización de componentes entre proyectos
- Responsive Web Design (RWD) y media queries
- Icono de menu (burger menu) y sidebar modal para el menu en mobile: uso de componentes proyectados y property binding con modelSignals
- Cambios en el layout/header para mostrar distintos menús según el tamaño de la pantalla: burger menu en mobile, menu en el header en tablet y sidebar fijo en desktop
- Imágenes responsive con la nueva directiva NgOptimizedImage de Angular 15. Ejemplo cou una imagen en la página about-page
- Proyección de contenido en el componente Card
- Dialog y Modal responsive, con media queries. Botones de confirmación y cancelación en el modal, con property binding de modelSignals para controlar la apertura y cierre del modal.
- Custom controls para los formularios basados en signals, con validación de campos y control de errores. 
- Creación de formularios automatizada con el componente CreateForm, que recibe un objeto de configuración y genera los campos del formulario de forma automática.
- Uso de servicios para gestionar el estado de la aplicación, con signals y computedSignals. Ejemplo con el servicio AuthStore para gestionar el estado de autenticación del usuario.
- Creación de rutas con parámetros, para poder mostrar distintas páginas según el parámetro que se pase en la ruta. Ejemplo con las páginas login, register y profile en la feature auth.
- Simulación de login y logout, registro y edición de perfil, con navegación entre las páginas correspondientes. No se implementa ninguna funcionalidad real de backend.
- Multiples imágenes responsive en un grid, con navegación a una página de detalle para cada imagen. Ejemplo con imágenes de paisajes (lands) en la feature lands.
- Creación de un componente carrusel para navegar entre las imágenes de la feature lands, con botones next y previous y navegación circular entre las imágenes.
- Uso de la nueva API de transiciones de animación entre rutas en Angular 17, con la función withViewTransitions() y los pseudo-elementos ::view-transition-old() y ::view-transition-new() para aplicar animaciones a los elementos que están siendo reemplazados y a los que están siendo añadidos en la transición de vista.

## Inicio

Elementos del design system para otros proyectos

```shell
ng g app demo-03-rwd --style css --ssr=false -t -s -p alc
```

Se añade un fichero demo-03-ds.rwd con la información del proyecto demo-03-ds 

Se añade un nuevo commit con el mensaje '[demo-03-ds] Add initial project'

```shell
git add .
git commit -m "[demo-03-rwd] Add initial project"
```

Nota: en el workspace ya esta instalado el linter angular-eslint y Angular Aria.

Desde el proyecto demo-03-ds se copia parte de la carpeta `src`:

Los componentes del core y del design system demo-03-ds, ya creados:

- Footer
- Header
- Logo-Coders
- Socials

- Button
- Button-Group
- Card
- Checkbox
- Create-Form
- Dialog
- Input
- Input-File
- Menu
- Modal
- RadioButtons
- Select
- Separator

Y los pipes personalizados:

- ShowErrorPipe para mostrar información de errores (Error, HttpError)
- SafeHTMLPipe para mostrar contenido HTML seguro en el navegador 

Se añade un nuevo commit con el mensaje '[demo-03-ds] Add src/core from demo-03-ds'

```shell
git add .
git commit -m "[demo-03-ds] Add src/core from demo-03-ds"
```

Otros elementos copiados o similares a los del proyecto anterior

- src/styles.css (con body { min-width: 360px; } para que no se rompa el diseño en móviles)
- src/app/app.component.html
- src/app/app-routes.ts (Solo con la ruta home)
- src/features/home/home-page.ts (Solo con el header)
- src/features/home/home-page.spec.ts
- src/features/pages.css

Se sustituye 'demo 03-ds' por 'demo 03-rwd' en los ficheros en los que aparezca (index.html, app.ts, home-page)

Se añade un nuevo commit con el mensaje '[demo-03-rwd] Add other src files from demo-03'

```shell
git add .
git commit -m "[demo-03-rwd] Add src from demo-03"
```

## Página About inicial

Se añade una nueva página, para poder probar la navegación, mediante el comando:

```shell
ng g c features/about/about-page --flat --project demo-03-rwd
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
  },
  {
    path: 'about',
    loadComponent: () => import('./features/about/about-page'),
    title: 'About'
  }
```

Se añaden los environments de desarrollo y producción, con las propiedades production y title del proyecto demo-03-rwd

```shell
ng g environments --project demo-03-rwd
```

Se añade un nuevo commit con el mensaje '[demo-03-rwd] Add about page and environments'

```shell
git add .
git commit -m "[demo-03-rwd] Add about page and environments"
```

## Nuevos componentes del design system

Añadimos componentes para 

- el icono para el menu en el modo mobile (burger menu) 
- el sidebar para el menu en el modo mobile cuando el usuario pulsa el icono del menu.


````shell
ng g c src/core/components/menu-mobile --flat --project demo-03-rwd
ng g c src/core/components/sidebar-modal --flat --project demo-03-rwd
````

###  Menu mobile

El menu mobile lo mostramos en el header y tiene dos partes:

- el icono del menu, que se muestra en el header
- el componente del sidebar que se muestra cuando el usuario pulsa el icono del menu

```html
  <nav>
    <button id="menu-icon" (click)="openMenu()">
      <svg>...</svg>
    </button>
  </nav>
  <alc-side-bar [(isOpen)]="isOpen">
    <alc-menu [options]="options()" [vertical]="true" />
  </alc-side-bar>
```

En el componente se definen

- propiedad isOpen, que es un signalModel de tipo booleano, 
- propiedad options, que es un input de tipo MenuOption[] y es requerida

```ts
export class MenuMobile {
  protected readonly isOpen = model(false);
  public readonly options = input.required<MenuOption[]>();
  public readonly size = input('3rem');

  openMenu() {
    this.isOpen.set(true);
  }
}
```

El handler del icono cambia a true la signalModel isOpen.

La signalModel isOpen se pasa al componente alc-side-bar mediante property binding, para que el sidebar se muestre cuando isOpen es true.

El componente alc-menu se proyecta dentro del sidebar y recibe las opciones del menu mediante property binding y el atributo vertical en true.

### Sidebar modal

Es una variación de modal que ya tenemos en el design system, pero 

- se muestra desde el lateral de la pantalla y no desde el centro.
- tiene un icono de cerrar en la parte superior derecha, que permite cerrar el sidebar modal.
- recibe como proyección de contenido un componente alc-menu, que es el menu del sidebar.

```html
  <dialog #dialog>
    <div class="header">
      <button (click)="close()" title="Cerrar" aria-label="Cerrar modal">
    <svg>...</svg>
      </button>
    </div>
    <ng-content />
  </dialog>
```

El componente 

- tiene una signalModel isOpen, de tipo booleano.
- un viewChild para el elemento dialog del template, que nos permite abrir y cerrar el modal desde el código.
- un efecto que se ejecuta cuando cambia el valor de isOpen, para abrir o cerrar el modal según corresponda, con los métodos showModal() y close() nativos del elemento dialog.

```ts
export class SidebarModal {
  readonly isOpen = model(false);
  protected readonly dialogElementRef = viewChild<ElementRef<HTMLDialogElement>>('dialog');
  constructor() {
    effect(() => {
      if (this.isOpen()) {
        this.dialogElementRef()?.nativeElement.showModal();
      } else {
        this.dialogElementRef()?.nativeElement.close();
      }
    });
  }

  close() {
    this.isOpen.set(false);
  }
}
```

## Cambios en el layout

### Header y App

En el header tenemos dos slots que reciben contenido correspondiente a los menús y se muestran según el tamaño de la pantalla utilizando media queries: 

```html
...
<div class="desktop">
  <ng-content select="[slot='menu']" />
</div>
...
<div class="mobile">
  <ng-content select="[slot='menu-mobile']" />
</div>
```

```css
.desktop {
  display: none;
  @media (width >= 640px) {
    display: block;
  }
}

.mobile {
  @media (width >= 640px) {
    display: none;
  }
}
```

En el app se proyectan los menús correspondientes en cada slot:

```html
 <alc-header [title]="title()">
  <alc-logo-coders slot="left" size="2rem" />
  <alc-menu slot="menu" [options]="menuOptions()" />
  <alc-menu-mobile slot="menu-mobile" [options]="menuOptionsMobile()" [size]="'2rem'" />
</alc-header>
```

En el componente app se definen las opciones de los menús, que son diferentes para desktop y mobile. Ambas viene generadas por el fichero de rutas

```ts
  protected readonly menuOptions = signal(MENU_OPTIONS);
  protected readonly menuOptionsMobile = signal(MENU_OPTIONS_MOBILE);
```

Subimos a GitHub los cambios realizados con el mensaje '[demo-03-rwd] Add menu mobile and sidebar modal'

```shell
git add .
git commit -m "[demo-03-rwd] Add menu mobile and sidebar modal"
```

### Sidebar fixed en desktop (1024 px o más)

Para pantallas de 1024 px o más, usamos un sidebar fijo a la izquierda de la pantalla.

Creamos el correspondiente componente alc-sidebar-fixed:

```shell
ng g c core/components/sidebar-fixed --project demo-03-rwd
```

En el definimos un slot para proyectar un menu y usamos media queries para que solo se muestre en pantallas de 1024 px o más.

```html
  <ng-content></ng-content>
```

```css
  :host {
    display: none;

    @media (min-width: 1024px) {
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      align-items: center;
      width: 15rem;
      padding: 1rem 0;
      background-color: var(--color-background-primary);
      color: var(--color-primary-hot);
    }
  }
```

En app añadimos el componente alc-sidebar-fixed y proyectamos el menu correspondiente en su interior:

```html
    <div class="wide">
      <alc-sidebar-fixed>
        <alc-menu [options]="menuOptions()" [vertical]="true" />
      </alc-sidebar-fixed>
      <main class="container">
        <router-outlet />
      </main>
    </div>
```

Subimos a GitHub los cambios realizados con el mensaje '[demo-03-rwd] Add sidebar fixed'

```shell
git add .
git commit -m "[demo-03-rwd] Add sidebar fixed"
```

## About page: Imagen responsive

En la página about-page añadimos una imagen responsive, usando el componente NgOptimizedImage de Angular.

```ts
  protected readonly image = signal({
    url: '/angular-advanced.webp',
    alt: 'Presentación de Angular Avanzado',
    intrinsicWidth: 1024,
    intrinsicHeight: 1024,
  });
```

```html
    <div class="image-container">
      <img
        [ngSrc]="image().url"
        [alt]="image().alt"
        [width]="image().intrinsicWidth"
        [height]="image().intrinsicHeight"
        priority
      />
    </div>
```

```css
    img {
      width: 100%;
      height: 100%;
      aspect-ratio: 1 / 1;
      max-width: 600px;
      object-fit: cover;
    }
```

Subimos a GitHub los cambios realizados con el mensaje '[demo-03-rwd] Add responsive image in about-page'

```shell
git add .
git commit -m "[demo-03-rwd] Add responsive image in about-page"
```

## Dashboard page

Incorporamos la página dashboard-page desde el proyecto demo-03-ds, para probar la navegación entre páginas y el diseño responsive. Añadimos la ruta correspondiente en el fichero app.routes.ts.

En ella se incluyen componentes del design system que ya hemos copiado desde demo-03-ds.

- Card
- ButtonGroup
- Button
- Dialog
- Modal

Los cuatro últimos componentes los hemos modificado para que sean responsive, añadiendo media queries en sus estilos.

Subimos a GitHub los cambios realizados con el mensaje '[demo-03-rwd] Add dashboard page with responsive components'

```shell
git add .
git commit -m "[demo-03-rwd] Add dashboard page with responsive components"
```

## Formulario responsive

Añadimos la página form-page, copiada desde demo-03-ds.

En ella se usan componentes del design system que ya hemos copiado desde demo-03-ds.

- CreateForm
- Input
- Select
- RadioButtons
- Checkbox
- ButtonGroup
- Button

Para que el formulario sea responsive, necesitamos un ajuste en el tamaño mínimo definido en el body, para que no aplique incorrectamente en el momento en que aparece la barra de scroll vertical en la pantalla. Por ello, cambiamos el valor de min-width en el body de 360px a un valor calculado

```css
body {
  min-width: calc(360px - (100vw - 100%));
}
```

Además, en el componente CreateForm, el ancho del formulario no se indica en vw, sino en porcentaje, para que se ajuste al tamaño de la pantalla.

```css
  form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    max-width: 400px;
  }
```

Creamos un nuevo componente para mostrar información pre-formateada cuando estemos en desarrollo, para poder ver el valor del formulario en tiempo real. 

```shell
ng g c core/design/pre --project demo-03-rwd
```

Recibirá un input requerido de tipo object y mostrará su valor en formato JSON, usando el pipe JsonPipe de Angular.

```ts
@Component({
  imports: [JsonPipe],

  selector: 'alc-pre',
  styles: `
    pre {
      background-color: var(--gray-100);
      padding: 1rem;
      border-radius: 10px;
      text-indent: -2rem;
    }
  `,
  template: `
    <pre>
     {{ object() | json }}
    </pre>
  `,
})
export class Pre {
  public readonly object = input.required<object>();
}
```

En el componente form-page, añadimos el componente alc-pre y le pasamos como input el valor del formulario, para que se muestre en tiempo real.

```html
  <alc-pre [object]="loginFieldTree().value()" />
```

Subimos a GitHub los cambios realizados con el mensaje '[demo-03-rwd] Add form page with responsive components'

```shell
git add .
git commit -m "[demo-03-rwd] Add form page with responsive components"
```

## Auth feature

### Auth store and user icon 

Creamos un servicio AuthStore para gestionar el estado de autenticación del usuario, con las propiedades isLoading, error y user.

```shell
ng g s features/auth/services/auth-store --project demo-03-rwd
```

De momento nos limitamos a definir las propiedades privadas de tipo signal que representan el estado de la autenticación, y sus correspondientes propiedades públicas de tipo signal de solo lectura que exponen el estado de autenticación.

```ts
interface User  {
  id: number;
  username: string;
};

@Service()
export class AuthStore {
  readonly #isLoading = signal(false);
  readonly #user = signal<User | null>(null);
  readonly #error = signal<Error | null>(null);
   readonly #hasRegisterPending = signal(false);

  public readonly isLoading = this.#isLoading.asReadonly();
  public readonly user = this.#user.asReadonly();
  public readonly error = this.#error.asReadonly();
  public readonly hasRegisterPending = this.#hasRegisterPending.asReadonly();
}
```

Añadimos en el core el componente user que copiamos desde otros proyectos.

En el componente Header, añadimos el componente alc-user y mostramos el nombre del usuario autenticado, usando la propiedad user del AuthStore.

```html
  <div class="user-icons">
    <!-- User Icons -->
    <alc-user />
    <p>{{ user() }}</p>
  </div>
```

```ts
  readonly user = computed(() => this.authStore.user()?.username ?? 'Guest');
```

Probando un usuario desde el código, podemos ver como se muestra el nombre del usuario en el header, junto con los iconos para el perfil y el logout.

Subimos a GitHub los cambios realizados con el mensaje '[demo-03-rwd] Add auth store and user icon'

```shell
git add .
git commit -m "[demo-03-rwd] Add auth store and user icon"
```

### Login, Register & Profile pages

Desde proyectos anteriores, copiamos en feature/auth las páginas de login, register y profile, junto con sus correspondientes rutas, que registramos como loadChildren en el fichero app.routes.ts 

En el **servicio AuthStore**, añadimos los métodos login, register, logout y completeRegister, que actualizan el estado de autenticación del usuario.

De momento no tienen funcionalidad real, solo modifican los estados con cierto retardo para simular la interacción con un backend.

```ts
  login() {
    console.log('[AuthStore] login()');
    this.#isLoading.set(true);
    setTimeout(() => {
      this.#userState.set(USER_DEMO);
      this.#isLoading.set(false);
      this.router.navigate(['/home']);
    }, 500);
  }

  logout() {
    console.log('[AuthStore] logout()');
    this.#isLoading.set(true);
    setTimeout(() => {
      this.#userState.set(null);
      this.#isLoading.set(false);
      this.router.navigate(['/home']);
    }, 500);
  }

  register() {
    console.log('[AuthStore] register()');
    this.#isLoading.set(true);
    setTimeout(() => {
      this.#isLoading.set(false);
      this.#hasRegisterPending.set(true);
    }, 500);
  }

  completeRegister() {
    console.log('[AuthStore] completeRegister()');
    this.#hasRegisterPending.set(false);
  }
```

Las **rutas** incluyen la posibilidad de recibir parámetros, por lo que la configuración de las rutas en app.config.ts incluye en la definición del provider la función `withComponentInputBindings()` para que los parámetros de la ruta se pasen como inputs a los componentes de las páginas.

La rutas de login distingue por parameters entre login y logout y podría diferenciar entre distintos tipos de login, como email-password, google, facebook, etc.

La ruta de profile distingue entre show y edit, para mostrar el perfil o editarlo.

```ts
export const authRoutes: Routes = [
  {
    path: 'login',
    redirectTo: 'login/on',
    pathMatch: 'full',
  },
  {
    path: 'login/:type',
    title: `User | ${environment.title}`,
    loadComponent: () => import('../pages/login-page'),
  },
  {
    path: 'register',
    title: `Registro | ${environment.title}`,
    loadComponent: () => import('../pages/register-page'),
  },
  {
    path: 'profile',
    redirectTo: 'profile/show',
    pathMatch: 'full',
  },
    {
    path: 'profile/:type',
    loadComponent: () => import('../pages/profile-page'),
    title: `Perfil | ${environment.title}`,
    // canActivate: [loggedGuard],
  },
];
```

La **página de login**, según el parámetro que reciba, muestra 

- un botón para simular el login y 
- otro para simular el logout, 
 
Ambos que llaman a los métodos correspondientes del AuthStore.

La **página de register** muestra un botón para simular el registro, que llama al método register del AuthStore y muestra un modal de información cuando el registro es exitoso. Al cerrarse el modal, se llama al método

La **página del perfil** muestra el nombre del usuario autenticado y 

- un botón para simular la edición del perfil, que navega a la ruta profile/edit
- un botón para simular que se guardan los campos editados del perfil, que navega de regreso a la ruta profile/show

Se completa así la navegación entre los elemento, sin ninguna funcionalidad real de backend, pero con la estructura de rutas y páginas que nos permitirá añadir en el futuro los componentes de formularios y las interacciones con el backend a traves de un nuevo servicio auth-repo.

Subimos a GitHub los cambios realizados con el mensaje '[demo-03-rwd] Add login, register and profile pages'

```shell
git add .
git commit -m "[demo-03-rwd] Add login, register and profile pages"
git push
```

## Lands feature: imágenes

Nota: Eliminamos la carpeta _resources_ del proyecto a nivel de Git/Github:

- la añadimos a .gitignore
- eliminamos del control de versiones con el comando:

```shell
git rm -r --cached _resources
git add .
git commit -m "Removed _resources now referenced in .gitignore"
```

Añadimos una nueva página **lands-page**, que muestra imágenes de paisajes (lands) y otra **details-page**, para mostrar una sola imagen, permitiendo navegar entre ellas con botones next y previous 

```shell
ng g c features/lands/pages/lands-page --flat --project demo-03-rwd
ng g c features/lands/pages/detail-page --flat --project demo-03-rwd
```

Se ajustan las características de las páginas:

- export default
- propiedad title()
- stylesUrl: pages.css

Se añaden la rutas correspondientes en el fichero app-routing.ts, y las rutas hijas en el fichero **lands.routes.ts**, con parámetros en el caso de la segunda página, para poder mostrar la imagen correspondiente según el id que se pase en la ruta.

En la ruta se añade el provider de Cloudinary, para que el componente NgOptimizedImage pueda cargar las imágenes desde la url de Cloudinary definida en los environments.

```ts
    providers: [provideCloudinaryLoader(environment.imagesUrl)],
```

En los **environments** añadimos la propiedad imagesUrl con la url de cloudinary donde se encuentran las imágenes de paisajes.

```ts
  imagesUrl: 'https://res.cloudinary.com/dip7gfqzk/'
```

Para disponer de las imágenes de paisajes, las subimos a Cloudinary y obtenemos la url de cada imagen. Creamos un fichero **images-data.ts** que contiene un array de objetos con la información de cada imagen, de acuerdo con el **interface** definido.

```ts
export interface ImageInfo {
  id?: number;
  url: string;
  alt: string;
  intrinsicWidth: number;
  intrinsicHeight: number;
}
```

### Lands page

En la página lands-page, mostramos todas las imágenes de paisajes en un grid, usando el componente NgOptimizedImage de Angular para que las imágenes sean responsive y se carguen de forma optimizada.

```html
<section aria-label="Imágenes">
  <div class="image-container">
    @for (image of images(); track image.id) {
      <a [routerLink]="['/lands', image.id]" [title]="image.alt">
        <img
          [ngSrc]="'lands/' + image.url"
          [alt]="image.alt"
          [width]="image.intrinsicWidth"
          [height]="image.intrinsicHeight"
          sizes="80vw, (min-width: 764px) 35vw, (min-width: 1024px) 25vw, (min-width: 1318px) 20vw"
        />
      </a>
    }
  </div>
</section>
```
```ts
  protected readonly images = signal<ImageInfo[]>(IMAGES_INFO);
```

El css define un grid que se adapta al tamaño de la pantalla gracias a la propiedad `repeat(auto-fit, minmax(300px, 1fr))`, sin necesidad de media queries.

```css
    .image-container {
      display: grid;
       grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1rem;
      justify-items: center;
      align-items: center;
    }
```

### Details page

Nota: como indica Angular, debemos añadir en el index.html la precarga de las imágenes que se van a mostrar:

```html
<link rel="preconnect" href="https://res.cloudinary.com">
```

En esta página mostramos una sola imagen de paisaje, según el id que se pase en la ruta. El componente define

- un parameter de tipo signal para el id de la imagen, que se obtiene de la ruta mediante el provider `withComponentInputBindings()`
- una signal con el array de imágenes, que se obtiene del fichero images-data.ts
- una signalComputed con la imagen actual, que se obtiene buscando en el array de imágenes la que tiene el id correspondiente.
- el título de la imagen actual, que se muestra en el header de la página y en el atributo title del elemento img.


```ts
  readonly id = input<string>();
  protected readonly images = signal<ImageInfo[]>(IMAGES_INFO);
  protected readonly image = computed<ImageInfo>(
    () =>
      this.images().find((image) => image.id?.toString() === this.id()) || {
        ...IMAGE_DEFAULT,
      },
  );
  protected readonly title = computed(() => this.image()?.alt);
  protected readonly description = signal(
    'Página de detalle de imágenes de paisajes (lands) para Responsive Web Design',
  );
```
```html
<hgroup>
  <h1>{{ title() }}</h1>
  <p>{{ description() }}</p>
</hgroup>
```

Subimos a GitHub los cambios realizados con el mensaje '[demo-03-rwd] Add lands and initial details pages'

```shell
git add .
git commit -m "[demo-03-rwd] Add lands and details pages"
```

### Componente carrusel

Creamos un nuevo componente **alc-carousel**, que recibe como input un array de imágenes y permite navegar entre ellas con botones next y previous.

```shell
ng g c core/design/carousel --project demo-03-rwd
```

Como inputs, el componente recibe el id de la imagen que se va a mostrar y el array de imágenes, que son requeridos. Y como property computada, establece la imagen actual que se va a mostrar, que se obtiene buscando en el array de imágenes la que tiene el id correspondiente.

```ts
  readonly id = input.required<string>();
  readonly images = input.required<ImageInfo[]>();

  protected readonly image = computed<ImageInfo | undefined>(() =>
    this.images()?.find((image) => image.id?.toString() === this.id()),
  );
```

La imagen se nuestra con la etiqueta img y la directiva NgOptimizedImage de Angular, para que sea responsive y se cargue de forma optimizada, usando el provider de Cloudinary el que definimos en las rutas de la feature lands.

```html
  <img
    [ngSrc]="'lands/' + image()?.url"
    [alt]="image()?.alt"
    [width]="image()?.intrinsicWidth"
    [height]="image()?.intrinsicHeight"
    sizes="80vw"
    priority
  />
```
Se añade un elemento de navegación con dos botones para navegar entre las imágenes, con rutas construidas en base a los computedSignals next() y previous() del componente.

```html
  <nav class="carousel-nav">
    <button 
      [routerLink]="['/lands', previousImage()?.id]"
      title="Imagen anterior" aria-label="Imagen anterior">
      <svg>...</svg>
    </button>
    <button 
      [routerLink]="['/lands', nextImage()?.id]"
      title="Imagen siguiente" aria-label="Imagen siguiente">
      <svg>...</svg>
    </button>
  </nav>
```

Las computed Signals permiten recorrer las imagenes de forma circular, de manera que cuando llegamos a la última imagen, el botón next nos lleva a la primera, y cuando estamos en la primera imagen, el botón previous nos lleva a la última.

```ts
  protected readonly previousImage = computed<ImageInfo>(() => {
    const currentIndex = this.images()?.findIndex((image) => image.id?.toString() === this.id());
    const previousIndex = currentIndex > 0 ? currentIndex - 1 : this.images()?.length - 1;
    return this.images()[previousIndex];
  });

  protected readonly nextImage = computed<ImageInfo>(() => {
    const currentIndex = this.images()?.findIndex((image) => image.id?.toString() === this.id());
    const nextIndex = currentIndex < this.images().length - 1 ? currentIndex + 1 : 0;
    return this.images()[nextIndex];
  });
```

Finalmente se añaden animaciones en las transiciones de páginas, tanto para el carrusel como para la navegación entre el resto de las páginas

En el fichero de configuración podemos activar en las rutas el uso de view transitions, añadiendo la función `withViewTransitions()` en el provider de la ruta.

```ts
    providers: [
      ... 
      provideRouter(routes, withComponentInputBinding(), withViewTransitions()),
    ],
``` 

Siempre en el fichero de estilos globales, debemos:

- crear una animación, que podemos definir con ayuda de herramientas de css como [WebCode.Tools](https://webcode.tools/css-generator/keyframe-animation/)
- aplicarla a determinados selectores, gracias a los pseudo-elementos `::view-transition-old()` y `::view-transition-new()`, que nos permiten aplicar estilos a los elementos que están siendo reemplazados y a los que están siendo añadidos en la transición de vista.

Para las imágenes del carrusel, aplicamos una animación de scale y swirl (remolino), que hace que la imagen actual desaparezca reduciendo su tamaño y la nueva aparezca girando en un remolino.

```css
.carrusel img {
  view-transition-name: swirl-img;
}

::view-transition-old(swirl-img) {
  animation: scale .5s ease 0s 1 normal forwards;
}

::view-transition-new(swirl-img) {
  animation: swirl 1s ease 0s 1 normal forwards;
}

@keyframes swirl {
  0% {
    opacity: 0;
    transform: rotate(-540deg) scale(0);
  }

  100% {
    opacity: 1;
    transform: rotate(0) scale(1);
  }
}

@keyframes scale {
	0% {
    transform: scale(1);
	}
  
	100% {
    transform: scale(0);
	}
}
```

A nivel de todas las rutas añadimos otra tansición de fade, que hace que la página actual desaparezca y la nueva aparezca con un efecto de desvanecimiento.

```css
::view-transition-old(root) {
  animation: exit 0.5s ease-in-out 0s 1 forwards;
}

::view-transition-new(root) {
  animation: fadeIn 1s ease-in-out 0s 1 forwards;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-50px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes exit {
  from {
    opacity: 1;
    /* transform: scale(1); */
  }
  to {
    opacity: 0;
    /* transform: scale(0.1); */
  }
}
```

Subimos a GitHub los cambios realizados con el mensaje '[demo-03-rwd] Add carousel component and view transitions'

```shell
add.
git commit -m "[demo-03-rwd] Add carousel component and view transitions"
```