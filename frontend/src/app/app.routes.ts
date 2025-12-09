import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'productos', pathMatch: 'full' },
  // Productos
  { path: 'productos', loadComponent: () => import('./components/product-list.component').then(m => m.ProductListComponent) },
  { path: 'productos/new', loadComponent: () => import('./components/product-form.component').then(m => m.ProductFormComponent) },
  { path: 'productos/:id/edit', loadComponent: () => import('./components/product-edit.component').then(m => m.ProductEditComponent) },
  // Categorías
  { path: 'categorias', loadComponent: () => import('./components/category-list.component').then(m => m.CategoryListComponent) },
  { path: 'categorias/new', loadComponent: () => import('./components/category-form.component').then(m => m.CategoryFormComponent) },
  { path: 'categorias/:id/edit', loadComponent: () => import('./components/category-edit.component').then(m => m.CategoryEditComponent) },
  // Movimientos
  { path: 'movimientos/:idProducto', loadComponent: () => import('./components/movimiento-list.component').then(m => m.MovimientoListComponent) },
  { path: 'movimientos/new/:idProducto', loadComponent: () => import('./components/movimiento-form.component').then(m => m.MovimientoFormComponent) },
  // fallback
  { path: '**', redirectTo: 'productos' }
];
