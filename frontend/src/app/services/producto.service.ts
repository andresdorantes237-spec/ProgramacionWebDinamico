import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { API_BASE } from '../api.config';
import { Producto } from '../models/producto.model';

interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
}

@Injectable({ providedIn: 'root' })
export class ProductoService {
  private base = `${API_BASE}/productos`;

  constructor(private http: HttpClient) {}

  create(producto: Producto): Observable<Producto> {
    return this.http.post<Producto>(this.base, producto);
  }

  getAll(): Observable<Producto[]> {
    return this.http.get<Page<Producto>>(`${this.base}?size=100`).pipe(
      map(page => page.content)
    );
  }

  get(id: number): Observable<Producto> {
    return this.http.get<Producto>(`${this.base}/${id}`);
  }

  update(id: number, producto: Producto): Observable<Producto> {
    return this.http.put<Producto>(`${this.base}/${id}`, producto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
