import { Injectable, computed, signal } from '@angular/core';
import { ItemPedido } from '../models/pedido.model';
import { Producto } from '../models/producto.model';

@Injectable({ providedIn: 'root' })
export class PedidoService {
  private readonly _items = signal<ItemPedido[]>([]);

  readonly items = this._items.asReadonly();
  readonly cantidadTotal = computed(() => this._items().reduce((s, i) => s + i.cantidad, 0));
  readonly total = computed(() => this._items().reduce((s, i) => s + i.producto.precio * i.cantidad, 0));

  agregar(producto: Producto): void {
    const existe = this._items().some(i => i.producto.id === producto.id);
    this._items.update(lista =>
      existe
        ? lista.map(i => (i.producto.id === producto.id ? { ...i, cantidad: i.cantidad + 1 } : i))
        : [...lista, { producto, cantidad: 1 }]
    );
  }

  aumentar(id: number): void {
    this._items.update(lista => lista.map(i => (i.producto.id === id ? { ...i, cantidad: i.cantidad + 1 } : i)));
  }

  // Validación: la cantidad nunca baja de 1 (para quitar el producto se usa eliminar)
  disminuir(id: number): void {
    this._items.update(lista =>
      lista.map(i => (i.producto.id === id && i.cantidad > 1 ? { ...i, cantidad: i.cantidad - 1 } : i))
    );
  }

  eliminar(id: number): void {
    this._items.update(lista => lista.filter(i => i.producto.id !== id));
  }

  vaciar(): void {
    this._items.set([]);
  }
}