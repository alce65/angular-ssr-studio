import { Routes } from '@angular/router';

export const authRoutes: Routes = [
  {
    path: 'login',
    redirectTo: 'login/on',
    pathMatch: 'full',
  },
  {
    path: 'login/:type',
    title: 'User | Demo 03',
    loadComponent: () => import('../pages/login-page'),
  },
  {
    path: 'register',
    title: 'Registro | Demo 03',
    loadComponent: () => import('../pages/register-page'),
  },
];
