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