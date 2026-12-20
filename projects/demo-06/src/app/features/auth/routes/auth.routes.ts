import { Routes } from '@angular/router';
import { environment } from '../../../../environments/environment';
// import {loggedGuard } from '../../../core/guards/auth-guard';

export const authRoutes: Routes = [
  {
    path: 'login',
    redirectTo: 'login/email-password',
    pathMatch: 'full',
  },
  {
    path: 'login/:type',
    title: `User | ${environment.title}`,
    loadComponent: () => import('../pages/login-page'),
  },
  {
    path: 'register',
    title: `Registro | ${environment.title}`,
    loadComponent: () => import('../pages/register-page'),
  },
  {
    path: 'profile',
    redirectTo: 'profile/show',
    pathMatch: 'full',
  },
    {
    path: 'profile/:type',
    loadComponent: () => import('../pages/profile-page'),
    title: `Perfil | ${environment.title}`,
    // canActivate: [loggedGuard],
  },
];

export default authRoutes;
