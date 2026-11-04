import React from 'react'
import CartSummary from "../../components/cart/CartSummary";
import { useNavigate } from "react-router-dom";
import "./PaymentView.css";
import Payment from '../../components/payment/Payment';
import { useSelector, useDispatch } from 'react-redux';
import { fetchCartItems, checkout } from '../../redux/cartSlice';

export default function PaymentView() {
    const {items, loading, error} = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  React.useEffect(() => {
        dispatch(fetchCartItems());
    }, [dispatch]);

  // mientras esperamos la respuesta del back
  if (loading) {
    return (
      <main className="shopping-cart-container">
        <p className="cart-empty-message">Cargando tu carrito...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="shopping-cart-container">
        <p className="cart-error">Error al cargar el carrito: {error}</p>
      </main>
    );
  }

    const handleCheckout = () => {
      dispatch(checkout())
        .unwrap()
        .then((orden) => {
          navigate(`/orden-confirmada/${orden.id}`, { state: { orden } });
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
            <CartSummary items={items} onClick={handleCheckout} />

        </div>
      )}
    </main>
  );
};
