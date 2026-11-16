// src/components/cart/CartSummary.jsx
// Cuadro de resumen: muestra los totales. No calcula nada,
import './CartSummary.css';
import { useNavigate } from 'react-router-dom';
import { calcularSubtotal, calcularSubtotalOriginal, calcularAhorro } from '../../utils/cart';
import { formatearPrecio } from '../../utils/precio';

const CartSummary = ({items, onClick}) => {
  const navigate = useNavigate();
  const ahorro = calcularAhorro(items);

  // Cada línea tiene 2 <span> para separar el texto con el precio. El total es un <h4> para destacarlo
  return (
    <div className="cart-summary">
      <h3>Resumen del carrito</h3>
      <p><span>Subtotal</span><span>{formatearPrecio(calcularSubtotalOriginal(items))}</span></p>

      {/* Solo se muestra si hay algún producto con descuento */}
      {ahorro > 0 && (
        <p><span>Descuento</span><span>-${formatearPrecio(calcularAhorro(items))}</span></p>
      )}

      <h4><span>Costo total</span><span>{formatearPrecio(calcularSubtotal(items))}</span></h4>
      <button className="checkout-btn" onClick={onClick}>
        Confirmar Carrito
      </button>
    </div>
  );
};

export default CartSummary;
