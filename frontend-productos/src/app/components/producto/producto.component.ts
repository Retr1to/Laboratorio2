import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../services/producto.service';
import { TipoProductoService } from '../../services/tipo-producto.service';
import { Producto, TipoDeProducto } from '../../models/producto.model';

@Component({
  selector: 'app-producto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './producto.component.html',
  styleUrl: './producto.component.css'
})
export class ProductoComponent implements OnInit {
  productos: Producto[] = [];
  tipos: TipoDeProducto[] = [];
  productoSeleccionado: Producto = {
    id: 0,
    tipoDeProductoId: 0,
    descripcion: '',
    valor: 0,
    costo: 0
  };
  modoEdicion = false;

  constructor(
    private productoService: ProductoService,
    private tipoService: TipoProductoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarProductos();
    this.cargarTipos();
  }

  cargarProductos(): void {
    this.productoService.obtenerTodosLosProductos().subscribe({
      next: (data) => {
        this.productos = data;
        console.log('Productos cargados:', data);
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error al cargar productos:', err)
    });
  }

  cargarTipos(): void {
    this.tipoService.obtenerTodosLosTipos().subscribe({
      next: (data) => {
        this.tipos = data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error al cargar tipos:', err)
    });
  }

  nuevoProducto(): void {
    this.productoSeleccionado = {
      id: 0,
      tipoDeProductoId: 0,
      descripcion: '',
      valor: 0,
      costo: 0
    };
    this.modoEdicion = false;
  }

  editarProducto(producto: Producto): void {
    this.productoSeleccionado = { ...producto };
    this.modoEdicion = true;
  }

  guardarProducto(): void {
    if (this.modoEdicion) {
      this.productoService.actualizarProducto(this.productoSeleccionado).subscribe({
        next: () => {
          this.cargarProductos();
          this.nuevoProducto();
          alert('Producto actualizado correctamente');
        },
        error: (err) => console.error('Error al actualizar:', err)
      });
    } else {
      this.productoService.crearProducto(this.productoSeleccionado).subscribe({
        next: () => {
          this.cargarProductos();
          this.nuevoProducto();
          alert('Producto creado correctamente');
        },
        error: (err) => console.error('Error al crear:', err)
      });
    }
  }

  eliminarProducto(id: number): void {
    if (confirm('¿Está seguro de eliminar este producto?')) {
      this.productoService.eliminarProducto(id).subscribe({
        next: () => {
          this.cargarProductos();
          alert('Producto eliminado correctamente');
        },
        error: (err) => console.error('Error al eliminar:', err)
      });
    }
  }

  cancelar(): void {
    this.nuevoProducto();
  }

  getNombreTipo(tipoId: number): string {
    const tipo = this.tipos.find(t => t.id === tipoId);
    return tipo ? tipo.tipo : 'N/A';
  }
}
