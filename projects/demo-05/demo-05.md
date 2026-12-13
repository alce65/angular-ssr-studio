# Auth & SSR

En este proyecto se añade SSR desde su creación.
Nota: en el workspace ya esta instalado el linter angular-eslint y Angular Aria.

```shell
ng g app demo-05 --style css --ssr -t -s -p alc
```

Se añade un fichero demo-05.md con la información del proyecto demo-05 

Se añade un nuevo commit con el mensaje '[demo-05] Add initial project'

```shell
git add .
git commit -m "[demo-05] Add initial project"
```

Se sustituye `src` por la correspondiente carpeta `src` del proyecto demo-03, para poder usar los componentes y servicios ya creados en el proyecto demo-03.
Se hace la copia desde el explorer y se sobrescriben los ficheros, conservando los nuevos en el proyecto demo-05 (ssr).

Se sustituye 'demo 03' por 'demo 05' en los ficheros en los que aparezca (index.html, app.ts, home-page)

Se añade un nuevo commit con el mensaje '[demo-05] Add src from demo-03'

```shell
git add .
git commit -m "[demo-05] Add src from demo-03"
```
