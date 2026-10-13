// src/services/cartService.js
// llamadas al backend del carrito

// mismos valores que usa el resto del proyecto (config/constants.js de tus amigos):
const API_URL = '/api';          // el proxy de vite.config.js lo manda a http://localhost:4002
const TOKEN_KEY = 'bambu-token'; // el login guarda el token en localStorage con esta clave

// traduce el codigo de error del back a un mensaje que se puede mostrar en pantalla
const mensajeDeError = (status) => {
  if (status === 401 || status === 403) return 'Tenés que iniciar sesión para ver tu carrito.';
  if (status === 400) return 'No se pudo completar la acción (¿no hay stock suficiente?).';
  if (status === 404) return 'No se encontró el producto en el carrito.';
  return `Error del servidor (código ${status}).`;
};

// hace el pedido al back. Agrega solo el token del usuario logueado
const pedir = async (ruta, opciones = {}) => {
  const token = localStorage.getItem(TOKEN_KEY);

  let respuesta;
  try {
    respuesta = await fetch(`${API_URL}${ruta}`, {
      ...opciones,
      headers: {
        ...(opciones.body ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });
  } catch {
    // fetch falla cuando el backend esta apagado
    throw new Error('No se pudo conectar con el servidor. ¿Está encendido el backend?');
  }

  if (!respuesta.ok) throw new Error(mensajeDeError(respuesta.status));

  // 204 = "salio bien, sin contenido"
  if (respuesta.status === 204) return null;
  return respuesta.json();
};

// GET /cart -> el back manda cada item anidado: { id, product: {...}, quantity }
// la pantalla espera cada item "plano": { productId, name, price, quantity, portadaBase64 }
export const getCart = async () => {
  const carrito = await pedir('/cart');

  // .map arma una copia nueva de la lista con el formato que usa la pantalla
  const items = carrito.items.map((item) => ({
    productId: item.product.id,
    name: item.product.name,
    price: item.product.finalPrice, // precio con descuento (si no hay descuento, es el mismo)
    quantity: item.quantity,
    portadaBase64: '', // sin foto por ahora: se muestra el placeholder
  }));

  // ...carrito copia id, status, etc. y items: items reemplaza la lista por la nueva
  return { ...carrito, items };
};

// el back no tiene "sumar uno": hay que mandarle la cantidad FINAL
export const updateItemQuantity = (productId, quantity) =>
  pedir(`/cart/items/${productId}`, {
    method: 'PUT',
    body: JSON.stringify({ quantity }),
  });

export const removeItem = (productId) =>
  pedir(`/cart/items/${productId}`, { method: 'DELETE' });

// POST /cart/items -> lo va a usar el boton "Agregar al carrito" (lo hace otro compañero)
// uso: await addItem(productoId, cantidad)
export const addItem = (productId, quantity) =>
  pedir('/cart/items', {
    method: 'POST',
    body: JSON.stringify({ productId, quantity }),
  });

// 1) crea la orden (el back vacia el carrito)   2) la paga
export const checkout = async () => {
  const orden = await pedir('/orders/checkout', { method: 'POST' });
  return pedir(`/orders/pay/${orden.id}`, { method: 'POST' });
};