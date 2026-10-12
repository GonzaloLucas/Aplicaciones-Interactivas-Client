// src/components/cart/CartSummary.jsx
// Cuadro de resumen: muestra los totales. No calcula subtotal ni envío,
// los recibe ya calculados. Solo calcula el total final.
import './CartSummary.css';
import { formatearPrecio } from '../../utils/cart';

const CartSummary = ({ subtotal, envio, onCheckout }) => {
  const total = subtotal + envio ;

  // Cada línea tiene 2 <span> para separar el texto con el prcio. El total es un <h4> para destacarlo
  return (
    <div className="cart-summary">
      <h3>Resumen del carrito</h3>
      <p><span>Subtotal</span><span>${formatearPrecio(subtotal)}</span></p>
      <p><span>Costo por envío</span><span>${formatearPrecio(envio)}</span></p>
      <h4><span>Costo total</span><span>${formatearPrecio(total)}</span></h4>
      <button className="checkout-btn" onClick={onCheckout}>
        Finalizar compra
      </button>
    </div>
  );
};

export default CartSummary;
