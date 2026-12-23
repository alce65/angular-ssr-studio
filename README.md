# SSR Studio

Incluido en el Workspace de VSCode Angular.Modern

WorkShops (talleres) de Angular 22.x (2026)

Posibles ejercicios / talleres sobre SSR para cursos de Angular

## Referencias

- [Server-side & hybrid rendering](https://angular.dev/guide/performance) Guía oficial de Angular sobre SSR y renderizado híbrido
- [Renderización en el servidor y renderización híbrida](https://docs.angular.lat/guide/performance) Guía oficial de Angular en español sobre SSR y renderizado híbrido

- [SSR (Server-Side Rendering) with Angular](https://medium.com/@nabeel47/ssr-server-side-rendering-with-angular-817292c3aa93) Articulo de Nabeel Ahmed en Medium del 12-10-2025sobre SSR con Angular Universal. Ejemplo con una lista de productos.

- [Complete Guide for Server-Side Rendering (SSR) in Angular](https://www.angulararchitects.io/blog/guide-for-ssr/) Artículo de Alexander Thalhammer en Angular Architects Blog del 23-03-2025 sobre SSR con Angular. 
 
- [Cómo combinar SSR, CSR y Prerender en un solo proyecto Angular](https://www.youtube.com/watch?v=BJz-Sskpg-g) video de **nicobytes** en YouTube del 01-04-2026
  Diferencias entre SSR, CSR y Prerender (Static). Posibilidad de definición de cada tipo a nivel de ruta (server routing). Ejemplo con un e-commerce ya creado al inicio del vídeo.


  [ToDo]: Seguir por aquí....

- [Angular 17 con SSR de cero a despliegue con nginx con i18n](https://www.youtube.com/watch?v=PqzCxBp0auc) video en YouTube de **Programación en español** el 20-5-2024
  Ejemplo de una internacionalización con traducciones a español e inglés utilizando la librería `@ngx-translate/core`. Se crea un proyecto con SSR con un selector de idionma y un mensaje ennapp que aparece en el idioma adecuado. Se despliega en un servidor nginx a partir de un repositorio de GitHub. Se utiliza un template de GitHub action ya creado y un servidor propio con ssh configurado para conectar a el.
- [#CSR, #SSR y #SSG: qué son y cuándo usarlos](https://www.youtube.com/watch?v=3_Yc-Pu86wA&t=4s) video en YouTube de **Programación en español** el 27-11-2023
  Revisión de los conceptos principales en las 3 diferentes formas de renderizado de una app Angular. Sin ejemplo de código. 

- [Angular Server Side Rendering en Español #ssr #angular17](https://www.youtube.com/watch?v=pTLRdBPGz74) video en YouTube de **Domini Code** el 9-02-2024
  Instalación de una app con SSR en Angular 17. Descripción de los ficheros generados en SSR. Servicio de datos a la API de [FakeStoreAPI](https://fakestoreapi.com/). Ejemplo de una lista de productos. Sin Auth. Comprobación de la carga de la app con SSR en el cófdigo inicila de la página y en la pestaña de red del inspector de elementos del navegador. 
- [Hidratación NO destructiva Angular 17 con SSG (Hydration graduating)](https://www.youtube.com/watch?v=s_WIGgV1krg&list=PL_9MDdjVuFjFUgQu_JDAWfiROWzLbzbdD&index=10) video en YouTube de Domini Code el 10-02-2024
  Concepto de hidratación. Apicación con la lista de productos. Sin el provider `provideClientHydration()` no se hidrata la app y no se puede interactuar con ella. Con la rede lenta en las herramientas de desarrollo del navegador se puede ver que la app se renderiza una segunda vez después de un parpadeo de pantalla (flick). Se evita este efecto gracias a la hidratación no destructiva. Medidas de Web Vitals en LightHouse. Sin el provider `provideClientHydration()` empeoran las métricas. Se puede configurar en el provider el cache de las peticiones: por defecto es para Get y se puede añadir para otros métodos HTTP
- [Angular 17: Explorando los Hooks AfterRender & AfterNextRende](https://www.youtube.com/watch?v=t9xGaG4w9Hc&list=PL_9MDdjVuFjFUgQu_JDAWfiROWzLbzbdD&index=11) video en YouTube de Domini Code el 11-02-2024. 
  Nuevos hooks(métodos) del ciclo de vida de los componentes. Permiten código que depende del navegador y del DOM, como por ejemplo el uso de Windows, localStorage, document, etc. Sustituyen el uso del token de inyección PLATFORM_ID y las funcione isPlatformBrowser() y isPlatformServer() para determinar donde se esta ejecutando el código. 
- [¿Cómo hacer deploy de SSR en VERCEL?](https://www.youtube.com/watch?v=xuy6ioIPUeU&list=PL_9MDdjVuFjFUgQu_JDAWfiROWzLbzbdD&index=12) 
  Revisión: ventajas del SSR. Opciones de despliegue: Amazon AWS, Cloudflare, Vercel... Crear un build de la aplicación. Install Vercel CLI. Login desde el CLI. Despliegue de la build local desde el CLI. Web vitals en LightHouse. 

- [Aprende Server Side Rendering en Angular - SSR Angular 17](https://www.youtube.com/watch?v=ft-1ZdF0b0A) video en YouTube de **Kevin Davila** el 12-01-2024. 
  Características del SSR. Ventajas del SSR. Creación de un proyecto con SSR. Características del proyecto. Ficheros de configuración. Hidratación no destructiva: `provideClientHydration()`. Ejemplo con un todo list obtenido de un API REST de [JsonPlaceholder](https://jsonplaceholder.typicode.com/]) directamente en app. Mensajes por consola en servidor (ng serve) y cliente (browser), Datos en la pestaña de red del inspector de elementos del navegador. Vista previa del HTML recibido en el navegador. Ejecución de los ciclos de vida en servidor y navegador: mensajes por consola. Request a la API solo en el servidor. Hidratación en el cliente. Código exclusivo en el cliente. Hooks AfterRender y AfterNextRender. 

## Instalación del workspace

Se crea directamente como Workspace de Angular al que luego se le añadirán los proyectos (app):

```shell
ng new ssr-studio --create-application=false  --ai-config  vscode
```

Se crea el WS incluyendo .editorconfig, .gitignore, readme.md, como un repo de git con un primer commit 'initial commit'.

Se usa git commit --amend para cambiar el mensaje del commit inicial a 'Initial commit' 

Se convierte el readme.md en readme.ng.md
Se añade un fichero readme.md con la información del workspace

```shell
git add .
git commit --amend -m "Initial commit"
```

Se añade el linter de Angular con:

```shell
ng lint
```

La primera vez ejecuta ng add angular-eslint

```shell
git add .
git commit -m "Add angular-eslint linter"
```

## Creación del proyecto demo-01

**Todo List SIN SSR**. Toma los datos de un API REST (JsonPlaceholder) y los muestra sin apenas formato. Se incluye para compararlo con el proyecto demo-02 que si tiene SSR.

![Captura de pantalla del proyecto demo-01](assets/demo-01.png)

Se añade un proyecto angular con:

```shell
ng g app demo-01 --style css --ssr false -t -s -p alc
```

Se añade un fichero demo-01.md con la información del proyecto demo-01 

Se añade un nuevo commit con el mensaje '[demo-01] Add initial project'

```shell
git add .
git commit -m "[demo-01] Add initial project"
```

## Creación del proyecto demo-02

**Todo List con SSR**. Toma los datos de un API REST (JsonPlaceholder) y los muestra sin apenas formato.

![Captura de pantalla del proyecto demo-02](assets/demo-02.png)

Se añade un proyecto angular con SSR:

```shell
ng g app demo-02 --style css --ssr -t -s -p alc
```

Se añade un fichero demo-02.md con la información del proyecto demo-02 

Se añade un nuevo commit con el mensaje '[demo-02] Add initial project'

```shell
git add .
git commit -m "[demo-02] Add initial project"
```

## Creación del proyecto demo-03

Layout de aplicación con Header y Footer

![Captura de pantalla del proyecto demo-03](assets/demo-03.png)

```shell
ng g app demo-03 --style css --ssr=false -t -s -p alc
```

Se añade un fichero demo-03.md con la información del proyecto demo-03 

Se añade un nuevo commit con el mensaje '[demo-03] Add initial project'

```shell
git add .
git commit -m "[demo-03] Add initial project"
```

## Creación del proyecto demo-04

i18n y SSR. Traducción a español e inglés de la aplicación demo-03. Se añade un componente `Locale` que permite seleccionar la localización de la aplicación.

![Captura de pantalla del proyecto demo-04](assets/demo-04.png)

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

## Creación del proyecto demo-05

**Inicio de un e-commerce con SSR**. Elementos de login contra la API de Dummyy registro (simulado)

![Captura de pantalla del proyecto demo-05: Home](assets/demo-05-home.png)
![Captura de pantalla del proyecto demo-05: Login](assets/demo-05-login.png)

En parte inspirado en [Login Completo con Cookies HttpOnly Seguro: Angular + ASP.NET Core 10](https://www.youtube.com/watch?v=QmobE3XDZYU) video de YouTube de Código Estudiante del 07/10/2026
 
En este proyecto se añadirá SSR desde su creación:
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

## Creación del proyecto demo-06

Login y registro con Supabase y SSR. Elementos de login y registro contra la API de Supabase.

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

### Referencias

- [Supabase docs](https://supabase.com/docs/guides/getting-started) Documentación oficial de Supabase.

- [Build a User Management App with Angular](https://supabase.com/docs/guides/getting-started/tutorials/with-angular) Ejemplo con Angular utilizando Supabase y Magic Link.

- [Angular: Login y Registro de authenticacion con Angular y Supabase](https://www.youtube.com/watch?v=VzySOOTe5jk) video de YouTube de Alonso Nava · IA del 11/12/2023.

- [Autenticación con Supabase - Angular en Firebase Studio #1](https://www.youtube.com/watch?v=IoR7__oNBlI) video de YouTube de Soul Dev del 29/04/2025

## Creación del proyecto demo-03-ds

Elementos del design system para otros proyectos

```shell
ng g app demo-03-ds --style css --ssr=false -t -s -p alc
```

Se añade un fichero demo-03-ds.md con la información del proyecto demo-03-ds 

Se añade un nuevo commit con el mensaje '[demo-03-ds] Add initial project'

```shell
git add .
git commit -m "[demo-03-ds] Add initial project"
```

## Creación del proyecto demo-03-rwd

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