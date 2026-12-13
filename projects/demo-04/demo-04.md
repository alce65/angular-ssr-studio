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
ng add @angular/ssr
```

Se sustituye `src` por la correspondiente carpeta `src` del proyecto demo-03, para poder usar los componentes y servicios ya creados en el proyecto demo-03.

Se sustituye 'demo 03' por 'demo 04' en los ficheros en los que aparezca (index.html, app.ts, home-page)

Se añade un nuevo commit con el mensaje '[demo-04] Add src from demo-03'

```shell
git add .
git commit -m "[demo-04] Add src from demo-03"
```

## Internalización de la aplicación

Instalamos los paquetes necesarios para la internalización de la aplicación:

```shell
npm i @ngx-translate/core @ngx-translate/http-loader
git add .
git commit -m "[demo-04] Install @ngx-translate"
```

### Componte `Locale`

Creamos las posibles localizaciones y el componente que permite seleccionar la localización de la aplicación.

- interfaz `LocaleOption` 
- datos de localización `locale.data.ts`
- componente `Locale` en `core/components/locale/locale.ts` que permite seleccionar la localización de la aplicación. 

Añadimos los cambios a Git/GitHub:

```shell
git add .
git commit -m "[demo-04] Add localizations and locale component"
```

En el componente `Locale`, se incluye un `select` que permite seleccionar la localización de la aplicación. Se usa `ngModel` para enlazar el valor seleccionado con la propiedad `selectedLocale`, de tipo signal.

Se definme un efecto `changeLocale` que se ejecuta cada vez que cambia el valor de `selectedLocale`. En este efecto, se incluirá la lógica para cambiar el idioma de la aplicación.

```html
<select [(ngModel)]="selectedLocale" name="locale" >
  @for (locale of localeList(); track locale.value) {
    <option [value]="locale.value">{{ locale.label }}</option>
  }
</select>
```

```ts
export class Locale {
  protected readonly localeList = signal(LOCALE);
  protected readonly selectedLocale = signal(LOCALE[0].value);

  protected readonly changeLocale = effect(() => {
    const newLocale = this.selectedLocale();
    console.log('Selected Locale:', newLocale);
    // Here you can add logic to change the application's locale based on the selected value.
  })
}
```

### Configuración y Uso de `@ngx-translate` 

#### Archivos de traducciones
 
Se añaden en `public/assets/i18n` los archivos de traducción `en.json` y `es.json` con las traducciones de la aplicación.

Cada uno de los archivos de traducción contiene un objeto JSON con las claves y valores de las traducciones. Las claves tienen el mismo nombre en ambos archivos, y los valores son las traducciones correspondientes en cada idioma.

```json en.json
{
  "app": {
    "welcome": "Welcome to {{ appName }}",
    "info": "This is a demo application for i18n and SSR."
  }
}
```

```json es.json 
{
  "app": {
    "welcome": "Bienvenido a  {{ appName }}",
    "info": "Esta es la página principal de inicio de la aplicación."
  }
}
```

En los archivos de traducción, se puede usar la sintaxis `{{ variable }}` para incluir variables en las traducciones. Por ejemplo, en la clave `app.welcome`, se incluye la variable `appName` que se sustituirá por el nombre de la aplicación en tiempo de ejecución.


#### Configuración de `@ngx-translate`

En la configuración del proyecto, fichero `app.config.ts`, se define el provider pasa el servicio de traducciones. Como hace Angular Moderno, la librería `@ngx-translate/core` proporciona funciones específicas de declaración y configuración de los providers: `provideTranslateService` y `provideTranslateHttpLoader`. 

```ts
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideTranslateService({
      loader: provideTranslateHttpLoader({
        prefix: './assets/i18n/',
        suffix: '.json',
      }),
      fallbackLang: 'es',
      lang: 'es',
    }),
  ],
};
```

#### Selección del idioma: uso de `TranslateService` en el componente `Locale` 

En el componente que debe seleccionar el lenguaje de la aplicación, `Locale`, se inyecta el servicio `TranslateService` y se llama a la función `use` para cambiar el idioma de la aplicación.

```ts
export class Locale {
  readonly #trans = inject(TranslateService);

  protected readonly changeLocale = effect(() => {
    const newLocale = this.selectedLocale();
    this.#trans.use(newLocale);
  });
};
```

#### Uso de `TranslateService` en los componentes de la aplicación

A lo largo de la aplicación, se sustituye el texto estático por las claves de traducción, usando el pipe `translate` de la librería `@ngx-translate/core`.

```html
  <h1>{{'app.welcome' | translate: { appName: appName() } }}</h1>
  <p>{{'app.info' | translate}}</p>
```

```ts
export default class HomePage {
  protected readonly appName = signal('Demo-04');
}
```

Añadimos los cambios a Git/GitHub:

```shell
git add .
git commit -m "[demo-04] Add i18n with @ngx-translate"
```

## SSR

Se añade SSR al proyecto demo-04 con:

```shell
ng add @angular/ssr --project demo-04
```

Crea los fichreos

- `projects/demo-04/src/main.server.ts`
- `projects/demo-04/src/app/app.config.server.ts`
- `projects/demo-04/src/app/app.routes.server.ts`
- `projects/demo-04/src/server.ts`

Actualiza 

- `projects/demo-04/src/app/app.config.ts` para añadir a los providers `provideClientHydration`.

Y los ficheros de configuración del proyecto:

- `angular.json`, para añadir la configuración de SSR en el build
  
    ```json
    "server": "projects/demo-04/src/main.server.ts",
    "outputMode": "server",
    "security": {
      "allowedHosts": []
    },
    "ssr": {
      "entry": "projects/demo-04/src/server.ts"
    }
  ```

  En la configuración de seguridad, se añade `localhost` a los `allowedHosts` para permitir la ejecución de la aplicación en el entorno local.

- `package.json`, para añadir el script `"serve:ssr:demo-04": "node dist/demo-04/server/server.mjs"` 
- `projects/demo-04/tsconfig.app.json`, para añadir `node` a los `types`.

Se añade un nuevo commit con el mensaje '[demo-04] Add SSR'

```shell
git add .
git commit -m "[demo-04] Add SSR"
```

### Build de la aplicación con SSR

```shell
ng build demo-04
npm run serve:ssr:demo-04
```