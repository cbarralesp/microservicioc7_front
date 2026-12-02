import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { ProductoApi } from '../../core/api/producto.api';
import { ResenaApi } from '../../core/api/resena.api';
import { Producto } from '../../core/models/producto.model';
import { Resena } from '../../core/models/resena.model';
import { ToastService } from '../../shared/ui/toast.service';

/** Pantalla de reseñas: lista y crea reseñas (resena-service, MongoDB) de los productos (producto-service). */
@Component({
  selector: 'app-resenas-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, DatePipe],
  templateUrl: './resenas.page.html',
  styleUrl: './resenas.page.css',
})
export class ResenasPage implements OnInit {
  private readonly resenaApi = inject(ResenaApi);
  private readonly productoApi = inject(ProductoApi);
  private readonly toast = inject(ToastService);
  private readonly ruta = inject(ActivatedRoute);

  protected readonly productos = signal<Producto[]>([]);
  protected readonly resenas = signal<Resena[]>([]);
  protected readonly cargando = signal(false);

  /** Producto elegido en el filtro de la lista (null = todos). */
  protected filtro: number | null = null;

  // campos del formulario "nueva reseña"
  protected productoId: number | null = null;
  protected autor = '';
  protected estrellas = 5;
  protected comentario = '';

  protected readonly opcionesEstrellas = [5, 4, 3, 2, 1];

  ngOnInit(): void {
    // Viene de la pantalla de productos con ?producto=ID: ya deja ese producto elegido.
    const id = Number(this.ruta.snapshot.queryParamMap.get('producto'));
    if (id) {
      this.filtro = id;
      this.productoId = id;
    }
    this.productoApi.listar().subscribe({
      next: (lista) => this.productos.set(lista),
      error: (e: Error) => this.toast.error(e.message),
    });
    this.cargar();
  }

  protected filtrar(productoId: number | null): void {
    this.filtro = productoId;
    this.cargar();
  }

  protected cargar(): void {
    this.cargando.set(true);
    this.resenaApi.listar(this.filtro).subscribe({
      next: (lista) => {
        this.resenas.set(lista);
        this.cargando.set(false);
      },
      error: (e: Error) => {
        this.cargando.set(false);
        this.toast.error(e.message);
      },
    });
  }

  protected crear(): void {
    if (!this.productoId || !this.autor.trim() || !this.comentario.trim()) {
      this.toast.error('Elige un producto y completa autor y comentario');
      return;
    }
    this.resenaApi
      .crear({
        productoId: this.productoId,
        autor: this.autor,
        estrellas: this.estrellas,
        comentario: this.comentario,
      })
      .subscribe({
        next: (r) => {
          this.toast.exito(`Reseña de ${r.autor} guardada en "${r.nombreProducto}"`);
          this.autor = '';
          this.estrellas = 5;
          this.comentario = '';
          this.cargar();
        },
        error: (e: Error) => this.toast.error(e.message),
      });
  }

  /** 4 estrellas -> ★★★★☆ */
  protected estrellasTexto(cantidad: number): string {
    return '★'.repeat(cantidad) + '☆'.repeat(5 - cantidad);
  }
}
