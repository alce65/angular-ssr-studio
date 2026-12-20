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

```shell