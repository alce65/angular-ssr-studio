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