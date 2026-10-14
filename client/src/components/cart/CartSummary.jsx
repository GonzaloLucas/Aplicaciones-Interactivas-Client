// src/components/cart/CartSummary.jsx
// Cuadro de resumen: muestra los totales. No calcula el subtotal,
// lo recibe ya calculado. Solo calcula el total final.
import './CartSummary.css';
import { formatearPrecio } from '../../utils/cart';

const CartSummary = ({ subtotal, onCheckout }) => {
  // por ahora total = subtotal (el back no cobra envío ni descuento)
  const total = subtotal;

  // Cada línea tiene 2 <span> para separar el texto con el prcio. El total es un <h4> para destacarlo
  return (
    <div className="cart-summary">
      <h3>Resumen del carrito</h3>
      <p><span>Subtotal</span><span>${formatearPrecio(subtotal)}</span></p>
      <h4><span>Costo total</span><span>${formatearPrecio(total)}</span></h4>
      <button className="checkout-btn" onClick={onCheckout}>
        Finalizar compra
      </button>
    </div>
  );
};

export default CartSummary;
