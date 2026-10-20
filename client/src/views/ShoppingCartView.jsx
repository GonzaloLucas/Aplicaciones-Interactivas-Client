// La vista solo dibuja,no sabe cómo se suma ni cómo se calcula nada: eso lo hace useCart().

import CartItem from "../components/cart/CartItem";
import CartSummary from "../components/cart/CartSummary";
import { useCart } from "../hooks/useCart";
import { useNavigate } from "react-router-dom";
import "./ShoppingCartView.css";


const ShoppingCartView = () => {
  // Desempaquetamos lo que devuelve el hook
  const { items, cargando, error, subtotal, subtotalOriginal, ahorro, sumar, restar, eliminar, finalizarCompra } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    finalizarCompra().then((orden) => {
      if (orden) navigate(`/orden-confirmada/${orden.id}`, { state: { orden } });
    });
  };

  // mientras esperamos la respuesta del back
  if (cargando) {
    return (
      <main className="shopping-cart-container">
        <p className="cart-empty-message">Cargando tu carrito...</p>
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
                sumar={sumar}
                restar={restar}
                eliminar={eliminar}
              />
            ))}
          </div>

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

export default ShoppingCartView;
