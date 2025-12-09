import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Categoria } from '../models/categoria.model';
import { CategoriaService } from '../services/categoria.service';

@Component({
  standalone: true,
  selector: 'app-category-list',
  imports: [CommonModule, RouterModule],
  templateUrl: './category-list.component.html',
  styleUrls: ['./category-list.component.css']
})
export class CategoryListComponent implements OnInit {
  categorias = signal<Categoria[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  constructor(private categoriaService: CategoriaService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.loading.set(true);
    this.error.set(null);
    this.categoriaService.getAll().subscribe({
      next: (data) => { this.categorias.set(data); this.loading.set(false); },
      error: (err) => { this.error.set(err?.message || 'Error cargando categorías'); this.loading.set(false); }
    });
  }

  deleteCategoria(id?: number) {
    if (!id) return;
    if (!confirm('¿Eliminar categoría?')) return;
    this.categoriaService.delete(id).subscribe({ next: () => this.load() });
  }
}
