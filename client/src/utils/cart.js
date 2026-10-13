// src/utils/cart.js


// el export es para ahcerlo visible desde otros archivos
export const calcularSubtotal = (items) =>
  items.reduce((acumulado, item) => acumulado + item.price * item.quantity, 0);


// suma lo que costaría todo SIN descuentos (precio original x cantidad)
export const calcularSubtotalOriginal = (items) =>
  items.reduce((acumulado, item) => acumulado + item.originalPrice * item.quantity, 0);

// cambia formato de num a moneda 
export const formatearPrecio = (numero) => numero.toLocaleString('es-AR');
