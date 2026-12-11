# Todo List SIN SSR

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

## Usando Observable (httpClient en el servicio repo)

Se añade us servicio repo, que obtendrá los datos de la API de JsonPlaceholder (https://jsonplaceholder.typicode.com/) para la entidad 'todos' (tasks):

```shell
ng g service services/tasks-api-repo
```

```ts
interface Task {
  id: number;
  title: string;
}

@Service()
export class TasksApiRepo {
  readonly #apiUrl = 'https://jsonplaceholder.typicode.com/todos';
  readonly #http = inject(HttpClient);

  getTasks() {
    return this.#http.get<Task[]>(this.#apiUrl).pipe(
      map((items) => items.slice(0, 10)),
      delay(1000)
    );
  }
}
```

Se añade el componente 'tasks-rx' que mostrará la lista de tareas obtenidas del servicio repo:

```shell
ng g component components/tasks-rx
```

```ts
@Component({
  imports: [],
  selector: 'app-tasks-rx',
  styles: ``,
  template: ` 
    <h2>tasks</h2> 
    @let tasks = tasks$ | async;
    @if (tasks === null) {
      <p>Loading...</p>
    } @else {
      @for (item of tasks; track item.id) {
        <p>{{ item.title }}</p>
      }
    }
    `,
})
export class TaskRx {
  readonly #repo = inject(TasksApiRepo);
  protected tasks$ = this.#repo.getTasks();
}
```

Se modifican las rutas del proyecto para que la ruta raiz ('/') cargue el componente 'tasks':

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
      import('./components/tasks-rx/tasks-rx').then((m) => m.TasksRx),
  },
];
```

Se incorporan los cambios al repositorio

```shell
git add .
git commit -m "[demo-01] Add tasks-rx component and routes"
``` 

## Comprobando el Client Side Rendering (CSR)

Al ver código fuente de la página en el navegador, se observa que no se han renderizado las tareas, ya que el proyecto no tiene SSR (Server Side Rendering).

El script main.js se encarga de renderizar el componente 'tasks' en el navegador, ejecutara la llamada a la API a traves del servicio repo y renderizará la lista de tareas en el navegador cuando reciba los datos.


```html
<!doctype html>
<html lang="en">
  <head>
    <script type="module" src="/@vite/client"></script>

    <meta charset="utf-8"/>
    <title>Demo01</title>
    <base href="/"/>
    <meta name="viewport" content="width=device-width, initial-scale=1"/>
    <link rel="icon" type="image/x-icon" href="favicon.ico"/>
  <link rel="stylesheet" href="styles.css"></head>
  <body>
    <alc-root></alc-root>
  <script src="main.js" type="module"></script></body>
</html>
```

En la herramienta de desarrollo del navegador, en la pestaña 'Network',con el filtro Fetch/XHR, se puede observar que se ha realizado una llamada a la API de JsonPlaceholder para obtener las tareas.

## Usando signals (resources en el servicio repo)

Se crea un nuevo método en el servicio repo utilizando los resources de Angular basados en signals.

Lo normal en peticiones HTTP sería un httpResource, pero en este caso al tener un método que devuelve un observable, se crea un resource basado en signals que encapsula la llamada al método getTasks() del servicio repo.

```ts
getTasksResource() {
  // return httpResource<Task[]>(() => this.#apiUrl, {
  //   parse: (response) => {
  //     return (response as Task[]).slice(0, 10);
  //   },
  // });
  return rxResource({
    stream: () => this.getTasks(),
  })
}
```

Se crea un nuevo componente 'tasks' que mostrará la lista de tareas obtenidas del servicio repo utilizando el resource basado en signals.

```shell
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
  protected readonly resource = this.#repo.getTasksResource();
}
```

Se añade una nueva ruta en el proyecto para que la ruta '/2' cargue el componente 'tasks':

```ts
{
  path: '2',
  loadComponent: () =>
    import('./components/tasks/tasks').then((m) => m.Tasks),
}
```

Se incorporan los cambios al repositorio

```shell
git add .
git commit -m "[demo-01] Add tasks component and routes using signals (resources)"
```
