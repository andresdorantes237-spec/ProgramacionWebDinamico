import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Categoria } from '../models/categoria.model';
import { CategoriaService } from '../services/categoria.service';

@Component({
  standalone: true,
  selector: 'app-category-form',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './category-form.component.html',
  styleUrls: ['./category-form.component.css']
})
export class CategoryFormComponent {
  model: Categoria = { nombre: '', descripcion: '' };
  saving = false;
  error: string | null = null;

  constructor(private categoriaService: CategoriaService, private router: Router) {}

  submit() {
    if (!this.model.nombre || this.model.nombre.trim() === '') {
      this.error = 'El nombre es obligatorio';
      return;
    }
    this.saving = true;
    this.error = null;
    this.categoriaService.create(this.model).subscribe({
      next: () => { this.saving = false; this.router.navigate(['/categorias']); },
      error: (e) => { 
        this.error = e?.error?.message || e?.error || e?.message || 'Error guardando categoría'; 
        this.saving = false;
        console.error('Error al guardar:', e);
      }
    });
  }
}
