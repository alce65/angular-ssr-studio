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
  {
    path: '2',
    loadComponent: () =>
      import('./components/tasks/tasks').then((m) => m.Tasks),  
  }
];
