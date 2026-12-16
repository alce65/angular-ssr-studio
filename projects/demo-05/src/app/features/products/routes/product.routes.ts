import { Routes } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { loggedGuard, adminGuard } from '../../../core/guards/auth-guard';

export const productRoutes: Routes = [
  {
    path: 'list',
    loadComponent: () => import('../pages/product-list-page'),
    title: `Productos | ${environment.title}`,
    data: {
      label: 'Productos',
      path: 'products/list',
    },
  },
  {
    path: 'admin',
    loadComponent: () => import('../pages/products-admin-page'),
    title: `Administración de Productos | ${environment.title}`,
    data: {
      label: 'Administración',
      path: 'products/admin',
    },
    canActivate: [loggedGuard, adminGuard],
  },
  {
    path: 'detail/:id',
    loadComponent: () => import('../pages/product-detail-page'),
    title: `Detalle de producto | ${environment.title}`,
  },
];
