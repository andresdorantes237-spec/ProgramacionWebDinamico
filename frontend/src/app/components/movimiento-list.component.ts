import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Movimiento } from '../models/movimiento.model';
import { MovimientoService } from '../services/movimiento.service';

@Component({
  standalone: true,
  selector: 'app-movimiento-list',
  imports: [CommonModule, RouterModule],
  templateUrl: './movimiento-list.component.html',
  styleUrls: ['./movimiento-list.component.css']
})
export class MovimientoListComponent implements OnInit {
  movimientos: Movimiento[] = [];
  idProducto: number | null = null;
  loading = false;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private movimientoService: MovimientoService
  ) {}

  ngOnInit(): void {
    this.idProducto = parseInt(this.route.snapshot.paramMap.get('idProducto') || '0', 10);
    if (this.idProducto) {
      this.load();
    }
  }

  load() {
    if (!this.idProducto) return;
    this.loading = true;
    this.error = null;
    this.movimientoService.getByProducto(this.idProducto).subscribe({
      next: (data) => { this.movimientos = data; this.loading = false; },
      error: (err) => { this.error = err?.message || 'Error cargando movimientos'; this.loading = false; }
    });
  }
}
