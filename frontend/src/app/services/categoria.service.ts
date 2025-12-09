import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { API_BASE } from '../api.config';
import { Categoria } from '../models/categoria.model';

interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
}

@Injectable({ providedIn: 'root' })
export class CategoriaService {
  private base = `${API_BASE}/categorias`;

  constructor(private http: HttpClient) {}

  create(categoria: Categoria): Observable<Categoria> {
    return this.http.post<Categoria>(this.base, categoria);
  }

  getAll(): Observable<Categoria[]> {
    return this.http.get<Page<Categoria>>(`${this.base}?size=100`).pipe(
      map(page => page.content)
    );
  }

  get(id: number): Observable<Categoria> {
    return this.http.get<Categoria>(`${this.base}/${id}`);
  }

  update(id: number, categoria: Categoria): Observable<Categoria> {
    return this.http.put<Categoria>(`${this.base}/${id}`, categoria);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
