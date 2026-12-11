import { Component, effect, inject } from '@angular/core';
import { TasksApiRepo } from '../../services/tasks-api-repo';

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

  private readonly loaded = effect(() => {
    if (this.resource.hasValue()) {
      console.log(this.resource.value()?.length, 'tareas recibidas desde el recurso');
    }
  });
}
