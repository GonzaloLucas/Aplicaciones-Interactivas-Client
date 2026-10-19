import { request } from "./api";

// GET /cart -> { id, status, items: [...] }
export const getCart = () => request("/cart");

// el back no tiene "sumar uno": hay que mandarle la cantidad FINAL
export const updateItemQuantity = (productId, quantity) =>
  request(`/cart/items/${productId}`, {
    method: "PUT",
    body: JSON.stringify({ quantity }),
  });

export const removeItem = (productId) =>
  request(`/cart/items/${productId}`, { method: "DELETE" });

// POST /cart/items
export const addItem = (productId, quantity) =>
  request("/cart/items", {
    method: "POST",
    body: JSON.stringify({ productId, quantity }),
  });

// 1) crea la orden (el back vacía el carrito)   2) la paga
export const checkout = () =>
  request("/orders/checkout", { method: "POST" }).then((orden) =>
    request(`/orders/pay/${orden.id}`, { method: "POST" })
  );
