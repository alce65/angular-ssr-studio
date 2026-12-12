# Demo-04 - i18n y SSR

```shell
ng g app demo-04 --style css --ssr=false -t -s -p alc
```

Se añade un fichero demo-04.md con la información del proyecto demo-04 

Se añade un nuevo commit con el mensaje '[demo-04] Add initial project'

```shell
git add .
git commit -m "[demo-04] Add initial project"
```

Nota: en el workspace ya esta instalado el linter angular-eslint y Angular Aria.

En este proyecto se añadirá SSR posteriormente con:

```shell
ng add @angular/platform-server
```

Se sustituye `src` por la correspondiente carpeta `src` del proyecto demo-03, para poder usar los componentes y servicios ya creados en el proyecto demo-03.

Se sustituye 'demo 03' por 'demo 04' en los ficheros en los que aparezca (index.html, app.ts, home-page)

Se añade un nuevo commit con el mensaje '[demo-04] Add src from demo-03'

```shell
git add .
git commit -m "[demo-04] Add src from demo-03"
```