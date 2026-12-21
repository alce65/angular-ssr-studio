# Demo-03-ds - Design System

Elementos del design system para otros proyectos

```shell
ng g app demo-03-ds --style css --ssr=false -t -s -p alc
```

Se añade un fichero demo-03-ds.md con la información del proyecto demo-03-ds 

Se añade un nuevo commit con el mensaje '[demo-03-ds] Add initial project'

```shell
git add .
git commit -m "[demo-03] Add initial project"
```

Nota: en el workspace ya esta instalado el linter angular-eslint y Angular Aria.

Se sustituye `src` por la correspondiente carpeta `src` del proyecto demo-03, para poder usar los componentes y servicios ya creados en el proyecto demo-03.

Se sustituye 'demo 03' por 'demo 03-ds' en los ficheros en los que aparezca (index.html, app.ts, home-page)

Se añade un nuevo commit con el mensaje '[demo-03-ds] Add src from demo-03'

```shell
git add .
git commit -m "[demo-03-ds] Add src from demo-03"
```

## Componentes del design system

Desde otros proyectos se pueden importar los componentes del design system demo-03-ds, ya creados:

- Menu
- Card
- Separator

Y los controles de formulario personalizados:

- Input
- Input-File
- Checkbox
- RadioButtons
- Select

Para mostrar información de errores (Error, HttpError) se incluye también un pipe ShowErrorPipe. 

Subir un nuevo commit con el mensaje '[demo-03-ds] Add components and controls'

## Páginas, menú y enrutamiento

Para empezar a mostrar los componentes del design system se añaden las páginas DashboardPage y FormPage, que muestran los componentes genéricos y los controles de formulario del design system.

```shell
ng g c features/dashboard/dashboard-page --flat --project demo-03-ds
ng g c features/form/form-page --flat --project demo-03-ds
```

Se modifican para que funcionen como páginas:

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
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard-page'),
    data: {
      label: 'Dashboard',
    },
  },
  {
    path: 'form',
    loadComponent: () => import('./features/form/form-page'),
    data: {
      label: 'Form',
    },
  },
  {
    path: '**',
    redirectTo: 'home',
  },
];

export const MENU_OPTIONS: MenuOption[] = routes
  .filter((route) => route.data?.['label'])
  .map((route) => ({
    label: route.data?.['label'] as string,
    path: route.path as string,
  }));
```

Se incorpora el menu de navegación desde app como proyección de contenido en el header, usando el componente Menu del design system demo-03-ds.

```html
<alc-header [title]="title()">
  <alc-logo-coders slot="left" size="2rem" />
    <alc-menu slot="menu" [options]="menuOptions()" />
</alc-header>
```

Subida a Git/GitHub con el mensaje '[demo-03-ds] Add pages and menu'

```shell
git add .
git commit -m "[demo-03-ds] Add pages and menu"
```

## DashboardPage

En la página DashboardPage se muestran los componentes genéricos del design system demo-03-ds, como el componente Card.

En él queremos incluir botones de acción, por lo que añadimos un nuevo componente ButtonGroup y Button, en de design system

```shell
ng g c core/design/button-group --project demo-03-ds
ng g c core/design/button --project demo-03-ds
```

Su uso en la página DashboardPage es el siguiente:

```html
<alc-button-group>
  <alc-button [expandButtons]="true" label="Mostrar info" (click)="showInfo()" />
  <alc-button
    [expandButtons]="true"
    label="Otro botón más largo"
    (click)="showMoreInfo()"
  />
</alc-button-group>
```

Subida a Git/GitHub con el mensaje '[demo-03-ds] Add button group and button'

```shell
git add .
git commit -m "[demo-03-ds] Add button group and button"
```