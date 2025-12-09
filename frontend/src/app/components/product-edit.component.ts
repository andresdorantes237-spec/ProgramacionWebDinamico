import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Producto } from '../models/producto.model';
import { Categoria } from '../models/categoria.model';
import { ProductoService } from '../services/producto.service';
import { CategoriaService } from '../services/categoria.service';

@Component({
  standalone: true,
  selector: 'app-product-edit',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './product-edit.component.html',
  styleUrls: ['./product-edit.component.css']
})
export class ProductEditComponent implements OnInit {
  model: Producto | null = null;
  categorias: Categoria[] = [];
  saving = false;
  loading = true;
  error: string | null = null;
  id: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productoService: ProductoService,
    private categoriaService: CategoriaService
  ) {}

  ngOnInit(): void {
    this.id = parseInt(this.route.snapshot.paramMap.get('id') || '0', 10);
    if (!this.id) {
      this.error = 'ID inválido';
      return;
    }
    this.loadProducto();
    this.loadCategorias();
  }

  loadProducto() {
    this.productoService.get(this.id!).subscribe({
      next: (data) => { this.model = data; this.loading = false; },
      error: (e) => { this.error = 'Error cargando producto: ' + (e?.message || ''); this.loading = false; }
    });
  }

  loadCategorias() {
    this.categoriaService.getAll().subscribe({
      next: (data) => { this.categorias = data; },
      error: (e) => { this.error = 'Error cargando categorías: ' + (e?.message || ''); }
    });
  }

  submit() {
    if (!this.model || !this.id) return;
    this.saving = true;
    this.error = null;
    this.productoService.update(this.id, this.model).subscribe({
      next: () => { this.saving = false; this.router.navigate(['/productos']); },
      error: (e) => { this.error = e?.message || 'Error guardando'; this.saving = false; }
    });
  }
}
