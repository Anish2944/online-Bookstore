import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: 'home/book/:id', renderMode: RenderMode.Server },
  { path: 'home/orders/confirmation/:id', renderMode: RenderMode.Server },
  { path: 'admin/books/:id', renderMode: RenderMode.Server },
  { path: 'admin/categories/:id', renderMode: RenderMode.Server },
  { path: 'admin/authors/:id', renderMode: RenderMode.Server },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
