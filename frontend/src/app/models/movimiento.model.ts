export type MovementType = 'entrada' | 'salida';

export interface Movimiento {
  idMovimiento?: number;
  idProducto: number;
  tipo: MovementType;
  cantidad: number;
  descripcion?: string;
}
