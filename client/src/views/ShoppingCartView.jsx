import CartItem from "../components/cart/CartItem";
import CartSummary from "../components/cart/CartSummary";
import "./ShoppingCartView.css";
import { useSelector, useDispatch } from 'react-redux';
import { fetchCartItems } from '../redux/cartSlice';
import React from "react";
import { useNavigate } from "react-router-dom";


const ShoppingCartView = () => {
  const {items, loading, error} = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate("/payment");
  };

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

  

  return (
    <main className="shopping-cart-container">
      <h2>Tu Carrito de Compras</h2>

      {error && <p className="cart-error">{error}</p>}

      {items.length === 0 ? (
        !error && <p className="cart-empty-message">Tu carrito está vacío :p</p>
      ) : (
        <div className="cart-grid">
          <div>
            {items.map((producto) => (
              <CartItem
                key={producto.productId}
                item={producto}
              />
            ))}
          </div>

          <CartSummary items={items} onClick={handleCheckout} />
        </div>
      )}
    </main>
  );
};

export default ShoppingCartView;
