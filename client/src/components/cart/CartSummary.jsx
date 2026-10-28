// src/components/cart/CartSummary.jsx
// Cuadro de resumen: muestra los totales. No calcula nada,
// recibe todo ya calculado desde useCart (por props).
import './CartSummary.css';
import { formatearPrecio } from '../../utils/cart';

const CartSummary = ({ subtotal, subtotalOriginal, ahorro, onCheckout }) => {
  // el total es lo que se paga: los precios ya vienen con el descuento de cada producto
  const total = subtotal;

  // Cada línea tiene 2 <span> para separar el texto con el precio. El total es un <h4> para destacarlo
  return (
    <div className="cart-summary">
      <h3>Resumen del carrito</h3>
      <p><span>Subtotal</span><span>${formatearPrecio(subtotalOriginal)}</span></p>

      {/* Solo se muestra si hay algún producto con descuento */}
      {ahorro > 0 && (
        <p><span>Descuento</span><span>-${formatearPrecio(ahorro)}</span></p>
      )}

      <h4><span>Costo total</span><span>${formatearPrecio(total)}</span></h4>
      <button className="checkout-btn" onClick={onCheckout}>
        Confirmar Carrito
      </button>
    </div>
  );
};

export default CartSummary;
