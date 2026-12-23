import { Routes } from '@angular/router';
import { MenuOption } from './core/types/menu.option';
import { provideCloudinaryLoader } from '@angular/common';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () => import('./features/home/home-page'),
  },
  {
    path: 'images',
    loadComponent: () => import('./features/images/images-page'),
    data: {
      label: 'Images',
    },
    providers: [
       provideCloudinaryLoader('https://res.cloudinary.com/dip7gfqzk/')
    ]
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard-page'),
    data: {
      label: 'Dashboard',
    },
  },
  {
    path: 'form',
    loadComponent: () => import('./features/form/form-page'),
    data: {
      label: 'Form',
    },
  },
  {
    path: '**',
    redirectTo: 'home',
  },
];

export const MENU_OPTIONS: MenuOption[] = routes
  .filter((route) => route.data?.['label'])
  .map((route) => ({
    label: route.data?.['label'] as string,
    path: route.path as string,
  }));