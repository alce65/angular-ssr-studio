# Todo List CON SSR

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

## SSR App

El schematic de Angular para crear un proyecto con SSR incluye la generación de los archivos necesarios para la configuración del servidor y la compilación del código para el entorno de servidor.

- `src/server.ts`: Archivo principal del servidor. Levanta un servidor de Node con Express. El servidor recibe el bootstrap de la aplicación definido en el siguiente fichero. 
- `src/main.server.ts`: Punto de entrada para la aplicación del lado del servidor. Exporta una función que recibirá un contexto desde el servidor Node y utiliza las configuraciones definidas en el siguiente fichero.
- `src/app/app.config.server.ts`: Configuración de la aplicación para el entorno del servidor. Define las configuraciones para el servidor, incluyendo sus rutas, definidas en el siguiente fichero, y hace `merge` con las definidas para el cliente, que siguen estando en `src/app/app.config.ts`. En este último, entre los providers se habrá incluido `provideClientHydration()`, que es necesario para que el cliente pueda reutilizar el estado de la aplicación generado por el servidor.
- `src/app/app.routes.server.ts`: Configuración de las rutas para el entorno del servidor. Define las rutas para el servidor estableciendo para todas ellas el modo `Prerender`.

Se incluyen también  nuevos comandos en el package.json para arrancar el servidor Node responsable del SSR del proyecto demo-02

```json
"scripts": {
   "serve:ssr:demo-02": "node dist/demo-02/server/server.mjs"
}
```

Cuando se ejecuta ng serve se compilan 2 bundles diferentes

**Browser bundles**     
Initial chunk files  | Names            |  Raw size
main.js              | main             |   2.78 kB | 
styles.css           | styles           | 112 bytes | 

**Server bundles**    
Initial chunk files  | Names            |  Raw size
main.server.mjs      | main.server      |   4.04 kB | 
server.mjs           | server           |   1.87 kB | 
polyfills.server.mjs | polyfills.server | 268 bytes | 

## Componentes y servicios: Tasks

Se añade us servicio repo, que obtendrá los datos de la API de JsonPlaceholder (https://jsonplaceholder.typicode.com/) para la entidad 'todos' (tasks):

```shell
ng g service services/tasks-api-repo
```

Se utiliza un rxResource para poder controlar la petición con httpClient, utilizando operadores de observables, y finalmente retornar un ResourceRef<Task[]> que será consumido por el componente 'tasks'

```ts
interface Task {
  id: number;
  title: string;
}

@Service()
export class TasksApiRepo {
  readonly #apiUrl = 'https://jsonplaceholder.typicode.com/todos';
  readonly #http = inject(HttpClient);

   getTasks(): ResourceRef<Task[] | undefined> {
    return rxResource({
      stream: () =>
        this.#http.get<Task[]>(this.#apiUrl).pipe(
          tap((items) => console.log(items.length, 'Tareas recibidas desde la API')),
          map((items) => items.slice(0, 10)),
          delay(1000),
        ),
    });
  }
}
```

Se añade el componente 'tasks' que mostrará la lista de tareas obtenidas del servicio repo utilizando el resource basado en signals:

```shell
ng g component components/tasks
```

```ts
@Component({
  imports: [],
  selector: 'alc-tasks',
  styles: ``,
  template: `
    <h2>tasks</h2>

    @if (resource.isLoading()) {
      <p>Loading...</p>
    }

    @if (resource.error()) {
      <p>Error: {{ resource.error()?.message }}</p>
    }

    @if (resource.hasValue()) {
      @for (item of resource.value(); track item.id) {
        <p>{{ item.title }}</p>
      } @empty {
        <p>No hay tareas</p>
      }
    }

  `,
})
export class Tasks {
  readonly #repo = inject(TasksApiRepo);
  protected readonly resource = this.#repo.getTasks();

  private readonlyloaded = effect(() => {
    if (this.resource.hasValue()) {
      console.log(this.resource.value()?.length, 'tareas recibidas desde el recurso');
    }
  });
}
```

Se modifican las rutas del proyecto para que la ruta raíz ('/') cargue el componente 'tasks':

```ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '1',
    pathMatch: 'full',
  },
  {
    path: '1',
    loadComponent: () =>
      import('./components/tasks/tasks').then((m) => m.Tasks),
  },
];
```

Se incorporan los cambios al repositorio

```shell
git add .
git commit -m "[demo-02] Add tasks component, repo service and routes"
``` 

## Comprobando el Server Side Rendering (SSR)

Al ver código fuente de la página en el navegador, se observa que se ha recibido un html que ya incluye las tareas renderizadas, ya que el proyecto tiene SSR (Server Side Rendering).

EL servidor ha sido responsable de ejecutar la llamada a la API a traves del servicio repo y renderizará la lista de tareas en el navegador cuando reciba los datos.

El script main.js se encarga de proporcionar a la aplicación la capacidad de respuesta ante las interacciones del usuario.

En un segundo script, el **script de estado**, se incluye un json con el estado de la aplicación, que contiene los datos de las tareas obtenidas del servidor, para que el cliente pueda reutilizarlo y no tenga que volver a hacer la llamada a la API.

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <script type="module" src="/@vite/client"></script>

    <meta charset="utf-8">
    <title>Demo02</title>
    <base href="/">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="icon" type="image/x-icon" href="favicon.ico">
    <link rel="stylesheet" href="styles.css">
  </head>
  <body><!--nghm-->
    <alc-root ng-version="22.3.3" ngh="1" ng-server-context="ssg"><h1>Hello, demo-02</h1><router-outlet></router-outlet><alc-tasks ngh="0"><h2>tasks</h2><!--container--><!--container--><p>delectus aut autem</p><p>quis ut nam facilis et officia qui</p><p>fugiat veniam minus</p><p>et porro tempora</p><p>laboriosam mollitia et enim quasi adipisci quia provident illum</p><p>qui ullam ratione quibusdam voluptatem quia omnis</p><p>illo expedita consequatur quia in</p><p>quo adipisci enim quam ut ab</p><p>molestiae perspiciatis ipsa</p><p>illo est ratione doloremque quia maiores aut</p><!--container--><!--container--><!--container--></alc-tasks><!--container--></alc-root>
  <script src="main.js" type="module"></script>
  <link rel="modulepreload" href="chunk-4IR4F6CY.js">
  <script id="ng-state" type="application/json">{"8a8bf18471be1c7063d332491babe5328065aa65d9c946df04dbc6d7e170e716":{"b":[{"userId":1,"id":1,"title":"delectus aut autem","completed":false},{"userId":1,"id":2,"title":"quis ut nam facilis et officia qui","completed":false},{"userId":1,"id":3,"title":"fugiat veniam minus","completed":false},{"userId":1,"id":4,"title":"et porro tempora","completed":true},{"userId":1,"id":5,"title":"laboriosam mollitia et enim quasi adipisci quia provident illum","completed":false},{"userId":1,"id":6,"title":"qui ullam ratione quibusdam voluptatem quia omnis","completed":false},{"userId":1,"id":7,"title":"illo expedita consequatur quia in","completed":false},{"userId":1,"id":8,"title":"quo adipisci enim quam ut ab","completed":true},{"userId":1,"id":9,"title":"molestiae perspiciatis ipsa","completed":false},{"userId":1,"id":10,"title":"illo est ratione doloremque quia maiores aut","completed":true},{"userId":1,"id":11,"title":"vero rerum temporibus dolor","completed":true},{"userId":1,"id":12,"title":"ipsa repellendus fugit nisi","completed":true},{"userId":1,"id":13,"title":"et doloremque nulla","completed":false},{"userId":1,"id":14,"title":"repellendus sunt dolores architecto voluptatum","completed":true},{"userId":1,"id":15,"title":"ab voluptatum amet voluptas","completed":true},{"userId":1,"id":16,"title":"accusamus eos facilis sint et aut voluptatem","completed":true},{"userId":1,"id":17,"title":"quo laboriosam deleniti aut qui","completed":true},{"userId":1,"id":18,"title":"dolorum est consequatur ea mollitia in culpa","completed":false},{"userId":1,"id":19,"title":"molestiae ipsa aut voluptatibus pariatur dolor nihil","completed":true},{"userId":1,"id":20,"title":"ullam nobis libero sapiente ad optio sint","completed":true},{"...": "...continua con el resto de los otros usuarios, hasta un total de 200 tasks.........."}],"h":{},"s":200,"st":"OK","u":"https:\u002F\u002Fjsonplaceholder.typicode.com\u002Ftodos","rt":"json"},"__nghData__":[{"t":{"2":"t0","3":"t1","4":"t2"},"c":{"2":[],"3":[],"4":[{"i":"t2","r":12,"t":{"1":"t3","2":"t4"},"c":{"1":[{"i":"t3","r":1,"x":10}],"2":[]}}]}},{"c":{"2":[{"i":"c3607649883","r":1}]}}]}</script>
</body>
</html>
```

En la herramienta de desarrollo del navegador, en la pestaña 'Network', con el filtro Fetch/XHR, se puede observar que NO se ha realizado ningua  llamada a la API de JsonPlaceholder para obtener las tareas.

En la consola donde se está ejecutando ng serve y por tanto el servidor de Node, se puede observar que se ha realizado una llamada a la API de JsonPlaceholder para obtener las tareas, y que el servidor ha devuelto 200 tareas.

Angular también muestra esos mensajes en la consola del broeser, junto con información sobre como se ha sdsarrollado el proceso en el servidor:

```shell
tasks-api-repo.ts:21 200 'Tareas recibidas desde la API'

content_script_bundle.js:1 Attempting handshake with backend Fri Dec 11 2026 11:14:37 GMT+0100 (hora estándar de Europa central)

tasks.ts:34 10 'tareas recibidas desde el recurso'

Angular hydrated 2 component(s) and 38 node(s), 0 component(s) were skipped. 0 defer block(s) were configured to use incremental hydration. Learn more at https://v22.angular.dev/guide/hydration.
```

- Todos los ciclos de vida de los componentes, excepto los after... se ejecutan tanto en el servidor, como en el cliente
- Las requests HTTP se ejecutan en el servidor, que incorpora los datos en el script de estado de la aplicación, que se envía al cliente
- el cliente reutiliza los datos obtenidos del servidor, evitando así la necesidad de realizar la misma petición HTTP desde el cliente.

### Código exclusivo para el cliente

Existen casos en los que se necesita ejecutar código exclusivo para el cliente, por ejemplo, para acceder a localStorage, sessionStorage, cookies, o para ejecutar código que dependa del DOM.

En esos casos, se puede utilizar la función `afterRender` para código que solo se ejecutará en el cliente o en el servidor.

```ts
constructor() {
  afterRender(() => {
    console.log('Este código solo se ejecutará en el cliente');
    localStorage.setItem('demo-02', 'Este código solo se ejecutará en el cliente');
  });
}
```

## Static Site Generation (SSG)

- Generación de sitios web estáticos
- Ejemplo de uso: Headless CMS para un blog (?)