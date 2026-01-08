import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipoProductoService } from '../../services/tipo-producto.service';
import { TipoDeProducto } from '../../models/producto.model';

@Component({
  selector: 'app-tipo-producto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tipo-producto.component.html',
  styleUrl: './tipo-producto.component.css'
})
export class TipoProductoComponent implements OnInit {
  tipos: TipoDeProducto[] = [];
  tipoSeleccionado: TipoDeProducto = { id: 0, tipo: '' };
  modoEdicion = false;

  constructor(
    private tipoService: TipoProductoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarTipos();
  }

  cargarTipos(): void {
    this.tipoService.obtenerTodosLosTipos().subscribe({
      next: (data) => {
        this.tipos = data;
        console.log('Tipos cargados:', data);
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error al cargar tipos:', err)
    });
  }

  nuevoTipo(): void {
    this.tipoSeleccionado = { id: 0, tipo: '' };
    this.modoEdicion = false;
  }

  editarTipo(tipo: TipoDeProducto): void {
    this.tipoSeleccionado = { ...tipo };
    this.modoEdicion = true;
  }

  guardarTipo(): void {
    console.log('guardarTipo - tipoSeleccionado:', this.tipoSeleccionado);
    console.log('guardarTipo - tipoSeleccionado.tipo:', this.tipoSeleccionado.tipo);
    
    if (this.modoEdicion) {
      this.tipoService.actualizarTipo(this.tipoSeleccionado).subscribe({
        next: () => {
          this.cargarTipos();
          this.nuevoTipo();
          alert('Tipo actualizado correctamente');
        },
        error: (err) => console.error('Error al actualizar:', err)
      });
    } else {
      this.tipoService.crearTipo(this.tipoSeleccionado).subscribe({
        next: () => {
          this.cargarTipos();
          this.nuevoTipo();
          alert('Tipo creado correctamente');
        },
        error: (err) => console.error('Error al crear:', err)
      });
    }
  }

  eliminarTipo(id: number): void {
    if (confirm('¿Está seguro de eliminar este tipo de producto?')) {
      this.tipoService.eliminarTipo(id).subscribe({
        next: () => {
          this.cargarTipos();
          alert('Tipo eliminado correctamente');
        },
        error: (err) => console.error('Error al eliminar:', err)
      });
    }
  }

  cancelar(): void {
    this.nuevoTipo();
  }
}
