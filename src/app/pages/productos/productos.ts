import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Producto } from '../../models/producto';
import { ProductosService } from '../../services/productos';
import { ProductoTarjeta } from '../../components/producto-tarjeta/producto-tarjeta';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [FormsModule, RouterLink, ProductoTarjeta],
  templateUrl: './productos.html'
})

export class Productos {
  private servicio = inject(ProductosService);
  private router = inject(Router);

  productos: Producto[] = [];
  filtro = '';
  categoria = 'Todas';
  categorias = ['Computadoras', 'Periféricos', 'Oficina'];
  ordenPrecio: 'sin' | 'asc' | 'desc' = 'sin';

  constructor() { this.recargar(); }

  recargar(): void { this.productos = this.servicio.listar(); }

  // Filtrado con arreglos y condicionales.
 get visibles(): Producto[] {
    const texto = this.filtro.toLowerCase().trim();
    const lista = this.productos.filter(p => {
      const coincideCategoria =
        this.categoria === 'Todas' || p.categoria === this.categoria;
      const coincideNombre =
        !texto || p.nombre.toLowerCase().includes(texto);
      return coincideCategoria && coincideNombre;
    });

    if (this.ordenPrecio === 'asc') {
      return [...lista].sort((a, b) => a.precio - b.precio);
    }
    if (this.ordenPrecio === 'desc') {
      return [...lista].sort((a, b) => b.precio - a.precio);
    }
    return lista;
  }

  get valorTotal(): number {
    return this.productos.reduce((a, p) => a + p.precio * p.stock, 0);
  }

  get stockBajo(): number {
    return this.productos.filter(p => p.stock < 5).length;
  }

  irEditar(id: number): void {
    this.router.navigate(['/productos/editar', id]);
  }

  eliminar(id: number): void {
    if (!confirm('¿Eliminar este producto?')) return;
    this.servicio.eliminar(id);
    this.recargar();
  }
}