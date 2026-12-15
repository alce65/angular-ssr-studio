import { Routes } from '@angular/router';
import { authRoutes } from './features/auth/routes/auth.routes';
import { environment } from '../environments/environment';
import { MenuOption } from './core/types/menu.option';
import { productRoutes } from './features/products/routes/product.routes';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () => import('./features/home/home-page'),
    title: `Inicio | ${environment.title}`,
  },
  {
    path: 'products',
    children: productRoutes,
  },
  {
    path: 'about',
    loadComponent: () => import('./features/about/about-page'),
    title: `Acerca de | ${environment.title}`,
    data: {
      label: 'Acerca de',
      path: 'about',
    },
  },
  {
    path: 'auth',
    children: authRoutes,
  },
  {
    path: '**',
    redirectTo: 'home',
  },
];

export const MENU_OPTIONS: MenuOption[] = routes
  .flatMap((route) => route.children ?? [route])
  .filter((route) => route.data?.['label'])
  .map((route) => route.data as MenuOption);
