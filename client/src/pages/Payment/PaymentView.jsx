import React from 'react'
import CartSummary from "../../components/cart/CartSummary";
import { useCart } from "../../hooks/useCart";
import { useNavigate } from "react-router-dom";
import "./PaymentView.css";
import PaymentMethodList from '../../components/payment/PaymentMethodList';
import BillingAddress from '../../components/payment/BillingAddress';
import Payment from '../../components/payment/Payment';

export default function PaymentView() {
    const { items, cargando, error, subtotal, subtotalOriginal, ahorro, sumar, restar, eliminar, finalizarCompra } = useCart();
    const navigate = useNavigate();

    const handleCheckout = () => {
    finalizarCompra().then((orden) => {
        if (orden) navigate(`/orden-confirmada/${orden.id}`, { state: { orden } });
    });
    };
    return (
    <main className="shopping-cart-container">

      {error && <p className="cart-error">{error}</p>}

      {items.length === 0 ? (
        !error && <p className="cart-empty-message">Tu carrito está vacío :p</p>
      ) : (
        <div className="cart-grid">
            <Payment/>

          <CartSummary
            subtotal={subtotal}
            subtotalOriginal={subtotalOriginal}
            ahorro={ahorro}
            onCheckout={handleCheckout}
          />
        </div>
      )}
    </main>
  );
};
