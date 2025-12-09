import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'productos/:id/edit',
    renderMode: RenderMode.Server
  },
  {
    path: 'categorias/:id/edit',
    renderMode: RenderMode.Server
  },
  {
    path: 'movimientos/:idProducto',
    renderMode: RenderMode.Server
  },
  {
    path: 'movimientos/new/:idProducto',
    renderMode: RenderMode.Server
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
