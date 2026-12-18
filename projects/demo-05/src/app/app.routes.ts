import { Routes } from '@angular/router';
import { environment } from '../environments/environment';
import { MenuOption } from './core/types/menu.option';
// import { authRoutes } from './features/auth/routes/auth.routes';
// import { productRoutes } from './features/products/routes/product.routes';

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
    loadChildren: () => import('./features/products/routes/product.routes'),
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
    loadChildren: () => import('./features/auth/routes/auth.routes'),
  },
  {
    path: '**',
    redirectTo: 'home',
  },
];

export const getMenuOptions = (routes: Routes): MenuOption[] => {
  return routes
    .flatMap((route) => route.children ?? [route])
    .filter((route) => route.data?.['label'])
    .map((route) => route.data as MenuOption);
}

export const ROOT_MENU_OPTIONS: MenuOption[] = getMenuOptions(routes);
