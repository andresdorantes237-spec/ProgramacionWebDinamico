import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Producto } from '../models/producto.model';
import { ProductoService } from '../services/producto.service';

@Component({
  standalone: true,
  selector: 'app-product-list',
  imports: [CommonModule, RouterModule],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  productos = signal<Producto[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.loading.set(true);
    this.error.set(null);
    this.productoService.getAll().subscribe({
      next: (data) => { 
        this.productos.set(data);
        this.loading.set(false);
      },
      error: (err) => { 
        this.error.set(err?.message || 'Error cargando productos');
        this.loading.set(false);
      }
    });
  }

  deleteProducto(id?: number) {
    if (!id) return;
    if (!confirm('¿Eliminar producto?')) return;
    this.productoService.delete(id).subscribe({ next: () => this.load() });
  }
}
