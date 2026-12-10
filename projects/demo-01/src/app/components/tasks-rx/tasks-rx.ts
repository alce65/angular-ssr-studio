import { Component, inject } from '@angular/core';
import { TasksApiRepo } from '../../services/tasks-api-repo';
import { AsyncPipe } from '@angular/common';

@Component({
  imports: [AsyncPipe],
  selector: 'alc-tasks-rx',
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
export class TasksRx {
  readonly #repo = inject(TasksApiRepo);
  protected tasks$ = this.#repo.getTasks();
}
