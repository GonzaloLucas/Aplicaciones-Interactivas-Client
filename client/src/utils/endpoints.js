// Todas las URLs del backend en un solo lugar.
//
// - Los endpoints SIN parámetros son constantes:      URL_CATEGORIES
// - Los endpoints CON parámetros son funciones:       URL_PRODUCTS_BY_CATEGORY(id)
//
// Los parámetros de consulta (?page=0&size=3) se pasan aparte, con getJson (ver api.js).

// "/backend" es el prefijo del proxy de Vite (ver vite.config.js): el navegador le pide los datos
// a Vite y Vite se los pide a http://localhost:4002, así no hay problemas de CORS en desarrollo.
// Si el front se publica y el backend queda en otra dirección, se define VITE_API_URL en un
// archivo .env (por ejemplo VITE_API_URL=https://mi-servidor.com) sin tocar el código.
export const API_BASE_URL = import.meta.env.VITE_API_URL ?? "/backend";

// ==================== Auth (público) ====================
export const URL_REGISTER = `${API_BASE_URL}/api/v1/auth/register`; // POST
export const URL_AUTHENTICATE = `${API_BASE_URL}/api/v1/auth/authenticate`; // POST -> { access_token }

// ==================== Categorías ====================
export const URL_CATEGORIES = `${API_BASE_URL}/categories`; // GET (público) | POST (ADMIN)
export const URL_CATEGORY_BY_ID = (id) => `${API_BASE_URL}/categories/${id}`; // GET | PUT | DELETE

// ==================== Productos ====================
export const URL_PRODUCTS = `${API_BASE_URL}/products`; // GET (público) | POST multipart (ADMIN)
export const URL_PRODUCT_BY_ID = (id) => `${API_BASE_URL}/products/${id}`; // GET | PUT | DELETE
export const URL_PRODUCT_DISCOUNT = (id) => `${API_BASE_URL}/products/${id}/discount`; // PUT (ADMIN)
export const URL_PRODUCT_IMAGES = (id) => `${API_BASE_URL}/products/${id}/images`; // POST multipart (ADMIN)
export const URL_PRODUCT_IMAGE = (id, imageId) =>
  `${API_BASE_URL}/products/${id}/images/${imageId}`; // PUT | DELETE (ADMIN)

// ==================== Búsqueda y filtrado de productos (público) ====================
export const URL_PRODUCTS_SEARCH_NAME = `${API_BASE_URL}/products/search/name`; // ?name=
export const URL_PRODUCTS_SEARCH_MAX_PRICE = `${API_BASE_URL}/products/search/max-price`; // ?maxPrice=
export const URL_PRODUCTS_SEARCH_MIN_PRICE = `${API_BASE_URL}/products/search/min-price`; // ?minPrice=
export const URL_PRODUCTS_SEARCH_PRICE_RANGE = `${API_BASE_URL}/products/search/price-range`; // ?minPrice=&maxPrice=
export const URL_PRODUCTS_SEARCH_ADVANCED = `${API_BASE_URL}/products/search/advanced`;
export const URL_PRODUCTS_BY_CATEGORY = (categoryId) =>
  `${API_BASE_URL}/products/search/category/${categoryId}`;

// ==================== Imágenes (público) ====================
export const URL_IMAGES = `${API_BASE_URL}/images`; // GET ?id=
export const URL_IMAGES_PORTADAS = `${API_BASE_URL}/images/portadas`; // GET

// ==================== Carrito (requiere token) ====================
export const URL_CART = `${API_BASE_URL}/cart`; // GET | DELETE (vacía el carrito)
export const URL_CART_ITEMS = `${API_BASE_URL}/cart/items`; // GET | POST { productId, quantity }
export const URL_CART_ITEM = (productId) => `${API_BASE_URL}/cart/items/${productId}`; // GET | PUT | DELETE
export const URL_CART_TOTAL = `${API_BASE_URL}/cart/total`; // GET
export const URL_CART_VALIDATE = `${API_BASE_URL}/cart/validate`; // GET

// ==================== Órdenes (requiere token) ====================
export const URL_ORDERS = `${API_BASE_URL}/orders`; // GET (ADMIN) | POST (ADMIN)
export const URL_ORDER_BY_ID = (id) => `${API_BASE_URL}/orders/${id}`; // GET | PUT | DELETE
export const URL_ORDERS_CHECKOUT = `${API_BASE_URL}/orders/checkout`; // POST
export const URL_ORDER_PAY = (id) => `${API_BASE_URL}/orders/pay/${id}`; // POST

// ==================== Usuarios (ADMIN) ====================
export const URL_USERS = `${API_BASE_URL}/users`; // GET
export const URL_USER_BY_ID = (id) => `${API_BASE_URL}/users/${id}`; // DELETE
export const URL_USER_ROLE = (id) => `${API_BASE_URL}/users/${id}/role`; // PUT { role }
