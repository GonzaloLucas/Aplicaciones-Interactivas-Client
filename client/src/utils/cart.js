// src/utils/cart.js


// el export es para ahcerlo visible desde otros archivos
// costo fijo del envio 
export const COSTO_ENVIO = 3500;


export const calcularSubtotal = (items) =>
  items.reduce((acumulado, item) => acumulado + item.price * item.quantity, 0);


export const calcularEnvio = (items) =>
  items.length > 0 ? COSTO_ENVIO : 0;

// cambia formato de num a moneda 
export const formatearPrecio = (numero) => numero.toLocaleString('es-AR');
