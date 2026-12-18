import { Routes } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { adminGuard } from '../../../core/guards/auth-guard';
import { MenuOption } from '../../../core/types/menu.option';
import { getMenuOptions } from '../../../app.routes';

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
    canActivate: [adminGuard],
  },
  {
    path: 'detail/:id',
    loadComponent: () => import('../pages/product-detail-page'),
    title: `Detalle de producto | ${environment.title}`,
  },
];

export default productRoutes;

export const PRODUCTS_MENU_OPTIONS: MenuOption[] = getMenuOptions(productRoutes);

