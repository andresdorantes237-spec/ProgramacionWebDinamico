import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Producto } from '../models/producto.model';
import { Categoria } from '../models/categoria.model';
import { ProductoService } from '../services/producto.service';
import { CategoriaService } from '../services/categoria.service';

@Component({
  standalone: true,
  selector: 'app-product-form',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent implements OnInit {
  model: Producto = { nombre: '', precio: 0, stock: 0, idCategoria: 0 };
  categorias: Categoria[] = [];
  saving = false;
  error: string | null = null;

  constructor(
    private productoService: ProductoService,
    private categoriaService: CategoriaService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCategorias();
  }

  loadCategorias() {
    this.categoriaService.getAll().subscribe({
      next: (data) => { this.categorias = data; },
      error: (e) => { this.error = 'Error cargando categorías: ' + (e?.message || ''); }
    });
  }

  submit() {
    if (!this.model.nombre || this.model.nombre.trim() === '') {
      this.error = 'El nombre es obligatorio';
      return;
    }
    if (!this.model.idCategoria || this.model.idCategoria === 0) {
      this.error = 'Debes seleccionar una categoría';
      return;
    }
    this.saving = true;
    this.error = null;
    this.productoService.create(this.model).subscribe({
      next: () => { this.saving = false; this.router.navigate(['/productos']); },
      error: (e) => { 
        this.error = e?.error?.message || e?.error || e?.message || 'Error guardando producto'; 
        this.saving = false;
        console.error('Error al guardar:', e);
      }
    });
  }
}
