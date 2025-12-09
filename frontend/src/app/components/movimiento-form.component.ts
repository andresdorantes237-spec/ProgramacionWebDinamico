import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Movimiento, MovementType } from '../models/movimiento.model';
import { MovimientoService } from '../services/movimiento.service';

@Component({
  standalone: true,
  selector: 'app-movimiento-form',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './movimiento-form.component.html',
  styleUrls: ['./movimiento-form.component.css']
})
export class MovimientoFormComponent implements OnInit {
  model: Movimiento = { idProducto: 0, tipo: 'entrada', cantidad: 0 };
  movementTypes: MovementType[] = ['entrada', 'salida'];
  saving = false;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private movimientoService: MovimientoService
  ) {}

  ngOnInit(): void {
    const idProducto = parseInt(this.route.snapshot.paramMap.get('idProducto') || '0', 10);
    if (idProducto) {
      this.model.idProducto = idProducto;
    }
  }

  submit() {
    this.saving = true;
    this.error = null;
    this.movimientoService.create(this.model).subscribe({
      next: () => {
        this.saving = false;
        this.router.navigate(['/movimientos', this.model.idProducto]);
      },
      error: (e) => {
        this.error = e?.message || 'Error guardando movimiento';
        this.saving = false;
      }
    });
  }
}
