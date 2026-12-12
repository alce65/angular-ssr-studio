# Demo-03 - i18n y SSR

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

En este proyecto se añadirá SSR posteriormente con:

```shell
ng add @angular/platform-server
```
