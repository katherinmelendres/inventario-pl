import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductosService } from '../../services/productos';

@Component({
  selector: 'app-estadisticas',
  standalone: true,
  imports: [RouterLink],
  template: `
    <h2>Estadísticas de precios</h2>

    <p>Total de productos: {{ productos.length }}</p>
    <p>Precio promedio: \${{ promedioPrecio.toFixed(2) }}</p>
    <p>Precio máximo: \${{ precioMaximo }}</p>

    <p><a routerLink="/productos">Volver al listado</a></p>
  `
})
export class Estadisticas {
  private servicio = inject(ProductosService);
  productos = this.servicio.listar();

  get promedioPrecio(): number {
    if (this.productos.length === 0) return 0;
    const suma = this.productos.reduce((acc, p) => acc + p.precio, 0);
    return suma / this.productos.length;
  }

  get precioMaximo(): number {
    if (this.productos.length === 0) return 0;
    return Math.max(...this.productos.map(p => p.precio));
  }
}