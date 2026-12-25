import { Routes } from "@angular/router";
import { environment } from "../../../../environments/environment";

export const landsRoutes: Routes = [
    {
      path: '',
      loadComponent: () => import('../pages/lands-page'),
      title: 'Lands | ' + environment.title,
    },
    {
      path: ':id',
      loadComponent: () => import('../pages/detail-page'),
      title: 'Land Detail | ' + environment.title,
    }
]

export default landsRoutes;