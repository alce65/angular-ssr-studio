# Demo-03 - App layout: Header & Footer

```shell
ng g app demo-03 --style css --ssr=false -t -s -p alc
```

Se añade un fichero demo-03.md con la información del proyecto demo-03 

Se añade un nuevo commit con el mensaje '[demo-03] Add initial project'

```shell
git add .
git commit -m "[demo-03] Add initial project"
```

Nota: en el workspace ya esta instalado el linter angular-eslint y Angular Aria.
Se no es así, se instala el linter angular-eslint y Angular Aria:

```shell
ng lint # La primera vez se ejecuta ng add angular-eslint
npm i @angular/aria
```

Se añaden los cambios a Git/GitHub:

```shell
git add .
git commit -m "[demo-03] Add angular-eslint linter and @angular/aria"
```

## Componentes del layout

Partiendo de los componentes habitualmente usados en los cursos de Angular, se añaden en `core/components` los siguientes componentes:

- `Header`: componente que contiene el logo y el link a la home page. Más adelante se podría añadir un menú de navegación, un campo de búsqueda, etc.
  - `Logo`: componente que contiene el logo de la aplicación. Se proyecta como contenido en el header.
- `Footer`: componente que contiene los enlaces a las redes sociales y el copyright.
  - `Socials`: componente que contiene los enlaces a las redes sociales. Se proyecta como contenido en el footer.

En `Socials`, se incorporan algunas novedades frente a los cursos de Angular: 

- se usa la directiva `Menu` de **Angular Aria** para mejorar la accesibilidad de los enlaces a las redes sociales.
- los enlaces a las redes sociales se definen en un fichero `socials.data.ts` como un array de objetos `MenuOption`, que contiene la información de cada enlace: `label`, `path` y `icon`.
- cono icon es un string con el código SVG del icono de la red social, se debe sanear para renderizar el código SVG de forma segura.
- para ello se crea el pipe `SafeHtmlPipe` que utiliza el servicio `DomSanitizer` de Angular para sanear el código HTML.

## Home Page y rutas

Se añade una página de inicio `feature/home/home-page.ts` como componente que se renderiza por defecto, para facilitar su carga en una ruta lazy.

De momento, todas las rutas definidas en `app.routes.ts` apuntan a la página de inicio, que se renderiza en el `router-outlet` del `AppComponent`.

- '' redirige a la ruta home
- 'home' apunta a la página de inicio
- '**' redirige a la ruta home 