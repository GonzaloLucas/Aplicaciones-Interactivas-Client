// src/hooks/useCart.js

import { useState, useEffect } from 'react';
import { calcularSubtotal, calcularSubtotalOriginal } from '../utils/cart';
import { getCart, updateItemQuantity, removeItem, checkout } from '../services/cartService';
import { TOKEN_KEY } from '../config/constants';

export const useCart = () => {
  const [items, setItems] = useState([]);
  const [cargando, setCargando] = useState(true); // esperando al back
  const [error, setError] = useState(null); // mensaje de error o null

  // pide el carrito al back y guarda los productos
  const cargar = () =>
    getCart().then((datos) => {
      setItems(datos.items);
    });

  // se ejecuta una sola vez, cuando aparece la pantalla
  useEffect(() => {
    cargar()
      .catch((e) =>
        setError(
          localStorage.getItem(TOKEN_KEY)
            ? e.message
            : 'Tenés que iniciar sesión para ver tu carrito.'
        )
      )
      .finally(() => setCargando(false));
  }, []);

  // hace una accion en el back y despues vuelve a pedir el carrito,
  // asi lo que se ve siempre coincide con la base de datos
  const ejecutar = (accion) => {
    setError(null);

    return accion()
      .then((resultado) => cargar().then(() => resultado))
      .catch((e) => {
        setError(e.message);
        return null;
      });
  };

  const sumar = (productId) => {
    const item = items.find((p) => p.productId === productId);
    if (item) ejecutar(() => updateItemQuantity(productId, item.quantity + 1));
  };

  const restar = (productId) => {
    const item = items.find((p) => p.productId === productId);
    if (item && item.quantity > 1)
      ejecutar(() => updateItemQuantity(productId, item.quantity - 1));
  };

  const eliminar = (productId) => {
    ejecutar(() => removeItem(productId));
  };

  const finalizarCompra = () => ejecutar(checkout);

  // lo que se paga (ya con descuentos) y lo que se pagaría sin ellos
  const subtotal = calcularSubtotal(items);
  const subtotalOriginal = calcularSubtotalOriginal(items);
  // diferencia = lo que se ahorra (redondeado a 2 decimales)
  const ahorro = Math.round((subtotalOriginal - subtotal) * 100) / 100;

  return {
    items,
    cargando,
    error,
    subtotal,
    subtotalOriginal,
    ahorro,
    sumar,
    restar,
    eliminar,
    finalizarCompra,
  };
};
