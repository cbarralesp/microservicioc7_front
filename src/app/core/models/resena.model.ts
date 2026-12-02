/** Reseña tal como la devuelve resena-service (ResenaResponse.java). El id es texto: lo genera MongoDB. */
export interface Resena {
  id: string;
  productoId: number;
  nombreProducto: string;
  autor: string;
  estrellas: number;
  comentario: string;
  creadoEn: string;
}

/** Lo que se envía para dejar una reseña (CrearResenaRequest.java). */
export interface NuevaResena {
  productoId: number;
  autor: string;
  estrellas: number;
  comentario: string;
}
