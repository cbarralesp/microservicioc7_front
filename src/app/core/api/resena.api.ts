import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { NuevaResena, Resena } from '../models/resena.model';

/** Capa de acceso a resena-service (MongoDB). */
@Injectable({ providedIn: 'root' })
export class ResenaApi {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.resenaApiUrl}/api/resenas`;

  /** Sin productoId devuelve todas las reseñas; con productoId, solo las de ese producto. */
  listar(productoId?: number | null): Observable<Resena[]> {
    const params = productoId ? new HttpParams().set('productoId', productoId) : undefined;
    return this.http.get<Resena[]>(this.url, { params });
  }

  crear(resena: NuevaResena): Observable<Resena> {
    return this.http.post<Resena>(this.url, resena);
  }
}
