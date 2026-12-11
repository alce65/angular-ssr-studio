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
