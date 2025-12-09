import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE } from '../api.config';
import { Movimiento } from '../models/movimiento.model';

@Injectable({ providedIn: 'root' })
export class MovimientoService {
  private base = `${API_BASE}/movimientos`;

  constructor(private http: HttpClient) {}

  create(mov: Movimiento): Observable<Movimiento> {
    return this.http.post<Movimiento>(this.base, mov);
  }

  // Get movements for a given product id
  getByProducto(idProducto: number): Observable<Movimiento[]> {
    return this.http.get<Movimiento[]>(`${this.base}/producto/${idProducto}`);
  }
}
