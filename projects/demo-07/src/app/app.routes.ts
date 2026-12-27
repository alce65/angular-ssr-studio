import { Routes } from '@angular/router';
import { MenuOption } from './core/types/menu.option';
import { environment } from '../environments/environment';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () => import('./features/home/home-page'),
    title: 'Home | ' + environment.title,
  },
  {
    path: 'locations',
    loadComponent: () => import('./features/locations/locations-page'),
    title: 'Locations | ' + environment.title,
    data: {
      label: 'Localizaciones',
    },
  },
  {
    path: 'about',
    loadComponent: () => import('./features/about/about-page'),
    title: 'About | ' + environment.title,
    data: {
      label: 'About',
    },
  },
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/routes/auth.routes'),
  },
  {
    path: '**',
    redirectTo: 'home',
  },
];

export const MENU_OPTIONS: MenuOption[] = [
  ...routes
    .filter((route) => route.data?.['label'])
    .map((route) => ({
      label: route.data?.['label'] as string,
      path: route.path as string,
    })),
];

export const MENU_OPTIONS_MOBILE: MenuOption[] = [
  {
    label: 'Home',
    path: 'home',
  },
  ...MENU_OPTIONS,
];
