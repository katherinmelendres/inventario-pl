import { Injectable } from '@angular/core';
import { Producto, ProductoEntrada } from '../models/producto';
import { environment } from '../../environments/environment';

// @Injectable permite compartir una instancia entre páginas.
@Injectable({ providedIn: 'root' })
export class ProductosService {
  private readonly clave = environment.storageKey;

  // Productos de ejemplo para el primer arranque.
  private iniciales: Producto[] = [
    { id: 1, nombre: 'Laptop', categoria: 'Computadoras', precio: 800, stock: 8 },
    { id: 2, nombre: 'PC de escritorio', categoria: 'Computadoras', precio: 950, stock: 4 },
    { id: 3, nombre: 'Notebook ligera', categoria: 'Computadoras', precio: 720, stock: 6 },
    { id: 4, nombre: 'Mini PC', categoria: 'Computadoras', precio: 480, stock: 3 },
    { id: 5, nombre: 'Monitor 24"', categoria: 'Computadoras', precio: 210, stock: 10 },
    { id: 6, nombre: 'Mouse inalámbrico', categoria: 'Periféricos', precio: 25, stock: 15 },
    { id: 7, nombre: 'Teclado mecánico', categoria: 'Periféricos', precio: 65, stock: 7 },
    { id: 8, nombre: 'Audífonos USB', categoria: 'Periféricos', precio: 40, stock: 2 },
    { id: 9, nombre: 'Webcam HD', categoria: 'Periféricos', precio: 55, stock: 9 },
    { id: 10, nombre: 'Base refrigerante', categoria: 'Periféricos', precio: 30, stock: 12 },
    { id: 11, nombre: 'Impresora multifunción', categoria: 'Oficina', precio: 180, stock: 5 },
    { id: 12, nombre: 'Silla ergonómica', categoria: 'Oficina', precio: 190, stock: 4 },
    { id: 13, nombre: 'Archivador metálico', categoria: 'Oficina', precio: 110, stock: 6 },
    { id: 14, nombre: 'Lámpara de escritorio', categoria: 'Oficina', precio: 28, stock: 11 },
    { id: 15, nombre: 'Destructora de papel', categoria: 'Oficina', precio: 95, stock: 3 },
  ];

  constructor() {
    // Se ejecuta al crear el servicio por primera vez.
    if (localStorage.getItem(this.clave) === null) {
      this.guardar(this.iniciales);
    }
  }

  private guardar(productos: Producto[]): void {
    localStorage.setItem(this.clave, JSON.stringify(productos));
  }

  listar(): Producto[] {
    const texto = localStorage.getItem(this.clave);
    return texto ? (JSON.parse(texto) as Producto[]) : [];
  }

  buscar(id: number): Producto | undefined {
    return this.listar().find((p) => p.id === id);
  }

  crear(datos: ProductoEntrada): Producto {
    const productos = this.listar();
    const id = Math.max(0, ...productos.map((p) => p.id)) + 1;
    const nuevo: Producto = { id, ...datos };
    productos.push(nuevo);
    this.guardar(productos);
    return nuevo;
  }

  actualizar(id: number, datos: ProductoEntrada): boolean {
    const productos = this.listar();
    const posicion = productos.findIndex((p) => p.id === id);
    if (posicion === -1) return false;
    productos[posicion] = { id, ...datos };
    this.guardar(productos);
    return true;
  }

  eliminar(id: number): boolean {
    const productos = this.listar();
    const restantes = productos.filter((p) => p.id !== id);
    if (restantes.length === productos.length) return false;
    this.guardar(restantes);
    return true;
  }
}