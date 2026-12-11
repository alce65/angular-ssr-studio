import { ResourceRef, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { delay, map, tap } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';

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
