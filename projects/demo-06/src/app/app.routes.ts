import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () => import('./features/home/home-page')
  },
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/routes/auth.routes')
  },
  {
    path: '**',
    redirectTo: 'home'
  }
];
