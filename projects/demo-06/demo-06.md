# Login y registro con Supabase y SSR. 

Elementos de login y registro contra la API de Supabase.

En este proyecto se añadirá SSR después de su creación y de haber incorporado el src de demo-03:
Nota: en el workspace ya esta instalado el linter angular-eslint y Angular Aria.

```shell
ng g app demo-06 --style css --ssr false -t -s -p alc
```

Se añade un fichero demo-06.md con la información del proyecto demo-06 

Se añade un nuevo commit con el mensaje '[demo-06] Add initial project'

```shell
git add .
git commit -m "[demo-06] Add initial project"
```

Se sustituye `src` por la correspondiente carpeta `src` del proyecto demo-03, para poder usar los componentes y servicios ya creados en el proyecto demo-03.

Se sustituye 'demo 03' por 'demo 06' en los ficheros en los que aparezca (index.html, app.ts, home-page)

Se añade un nuevo commit con el mensaje '[demo-06] Add src from demo-03'

```shell
git add .
git commit -m "[demo-06] Add src from demo-03 (Layout)"
```

## Se añade SSR al proyecto 

Se añade SSR al proyecto demo-06 con:

```shell
ng add @angular/ssr --project demo-06
```

Crea los ficheros

- `projects/demo-06/src/main.server.ts`
- `projects/demo-06/src/app/app.config.server.ts`
- `projects/demo-06/src/app/app.routes.server.ts`
- `projects/demo-06/src/server.ts`

Actualiza 

- `projects/demo-06/src/app/app.config.ts` para añadir a los providers `provideClientHydration`.

Y los ficheros de configuración del proyecto:

- `angular.json`, para añadir la configuración de SSR en el build
  
    ```json
    "server": "projects/demo-06/src/main.server.ts",
    "outputMode": "server",
    "security": {
      "allowedHosts": []
    },
    "ssr": {
      "entry": "projects/demo-06/src/server.ts"
    }
  ```

  En la configuración de seguridad, se añade `localhost` a los `allowedHosts` para permitir la ejecución de la aplicación en el entorno local.

- `package.json`, para añadir el script `"serve:ssr:demo-06": "node dist/demo-06/server/server.mjs"` 
- `projects/demo-06/tsconfig.app.json`, para añadir `node` a los `types`.

Se añade un nuevo commit con el mensaje '[demo-06] Add SSR'

```shell
git add .
git commit -m "[demo-06] Add SSR"
```
