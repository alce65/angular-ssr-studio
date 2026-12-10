import { Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { delay, map } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';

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
      delay(1000),
    );
  }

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
}
