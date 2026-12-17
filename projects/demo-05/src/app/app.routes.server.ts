import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // {
  //   path: 'auth/profile',
  //   renderMode: RenderMode.Client,
  // },
  // {
  //   path: 'products/admin',
  //   renderMode: RenderMode.Client,
  // },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
