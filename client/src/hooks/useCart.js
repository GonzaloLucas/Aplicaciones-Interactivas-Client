// src/hooks/useCart.js

import { useState, useEffect } from 'react';
import { calcularSubtotal } from '../utils/cart';
import { getCart, updateItemQuantity, removeItem, checkout } from '../services/cartService';

export const useCart = () => {

  const [items, setItems] = useState([]);
  const [cargando, setCargando] = useState(true); // esperando al back
  const [error, setError] = useState(null);       // mensaje de error o null

  // pide el carrito al back y guarda los productos
  const cargar = async () => {
    const datos = await getCart();
    setItems(datos.items);
  };

  // se ejecuta una sola vez, cuando aparece la pantalla
  useEffect(() => {
    cargar()
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false));
  }, []);

  // hace una accion en el back y despues vuelve a pedir el carrito,
  // asi lo que se ve siempre coincide con la base de datos
  const ejecutar = async (accion) => {
    try {
      setError(null);
      const resultado = await accion();
      await cargar();
      return resultado;
    } catch (e) {
      setError(e.message);
      return null;
    }
  };

  const sumar = (productId) => {
    const item = items.find((p) => p.productId === productId);
    if (item) ejecutar(() => updateItemQuantity(productId, item.quantity + 1));
  };

  const restar = (productId) => {
    const item = items.find((p) => p.productId === productId);
    if (item && item.quantity > 1) ejecutar(() => updateItemQuantity(productId, item.quantity - 1));
  };

  const eliminar = (productId) => {
    ejecutar(() => removeItem(productId));
  };

  const finalizarCompra = () => ejecutar(checkout);

  return {
    items,
    cargando,
    error,
    subtotal: calcularSubtotal(items),
    sumar,
    restar,
    eliminar,
    finalizarCompra,
  };
};
