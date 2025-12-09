import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Categoria } from '../models/categoria.model';
import { CategoriaService } from '../services/categoria.service';

@Component({
  standalone: true,
  selector: 'app-category-edit',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './category-edit.component.html',
  styleUrls: ['./category-edit.component.css']
})
export class CategoryEditComponent implements OnInit {
  model: Categoria | null = null;
  saving = false;
  loading = true;
  error: string | null = null;
  id: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private categoriaService: CategoriaService
  ) {}

  ngOnInit(): void {
    this.id = parseInt(this.route.snapshot.paramMap.get('id') || '0', 10);
    if (!this.id) {
      this.error = 'ID inválido';
      return;
    }
    this.loadCategoria();
  }

  loadCategoria() {
    this.categoriaService.get(this.id!).subscribe({
      next: (data) => { this.model = data; this.loading = false; },
      error: (e) => { this.error = 'Error cargando categoría: ' + (e?.message || ''); this.loading = false; }
    });
  }

  submit() {
    if (!this.model || !this.id) return;
    this.saving = true;
    this.error = null;
    this.categoriaService.update(this.id, this.model).subscribe({
      next: () => { this.saving = false; this.router.navigate(['/categorias']); },
      error: (e) => { this.error = e?.message || 'Error guardando'; this.saving = false; }
    });
  }
}
