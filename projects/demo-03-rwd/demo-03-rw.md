## Demo-03-rwd - Responsive Web Design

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

Se añade un nuevo commit con el mensaje '[demo-03-ds] Add other src files from demo-03'

```shell
git add .
git commit -m "[demo-03-ds] Add src from demo-03"
```

