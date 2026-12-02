/**
 * Desarrollo local: las URLs van vacías porque `ng serve` reenvía /api/productos, /api/pedidos
 * y /api/resenas a cada microservicio con proxy.conf.json (así no hace falta CORS en local).
 */
export const environment = {
  productoApiUrl: '',
  pedidoApiUrl: '',
  resenaApiUrl: '',
};
