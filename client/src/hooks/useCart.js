// src/hooks/useCart.js

import { useState } from 'react';
import { carritoMock } from '../data/carritoMock';
import { calcularSubtotal, calcularEnvio } from '../utils/cart';

export const useCart = () => {
  
  const [items, setItems] = useState(carritoMock);


  const sumar = (productId) => {
    setItems((prev) =>
      prev.map((p) => (p.productId === productId ? { ...p, quantity: p.quantity + 1 } : p))
    );
  };

  const restar = (productId) => {
    setItems((prev) =>
      prev.map((p) =>
        p.productId === productId && p.quantity > 1 ? { ...p, quantity: p.quantity - 1 } : p
      )
    );
  };

  // filter se queda solo con los productos que cumplen la condición.
  // Acá: todos los que NO tengan ese id (el borrado queda afuera).
  const eliminar = (productId) => {
    setItems((prev) => prev.filter((p) => p.productId !== productId));
  };

  return {
    items,
    subtotal: calcularSubtotal(items),
    envio: calcularEnvio(items),
    sumar,
    restar,
    eliminar,
  };
};
