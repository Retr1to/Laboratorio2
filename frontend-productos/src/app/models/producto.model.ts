export interface Producto {
  id: number;
  tipoDeProductoId: number;
  descripcion: string;
  valor: number;
  costo: number;
}

export interface TipoDeProducto {
  id: number;
  tipo: string;
}
