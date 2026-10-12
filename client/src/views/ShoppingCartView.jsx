

// La vista solo dibuja,no sabe cómo se suma ni cómo se calcula nada: eso lo hace useCart().

import CartItem from '../components/cart/CartItem';
import CartSummary from '../components/cart/CartSummary';
import { useCart } from '../hooks/useCart';
import './ShoppingCartView.css';

const ShoppingCartView = () => {
  // Desempaquetamos lo que devuelve el hook
  const { items, subtotal, envio, sumar, restar, eliminar } = useCart();

  return (
    <main className="shopping-cart-container">
      <h2>Tu Carrito de Compras</h2>

      {items.length === 0 ? (
        <p className="cart-empty-message">Tu carrito está vacío :p</p>
      ) : (
        <div className="cart-grid">
          <div>
            {items.map((producto) => (
              <CartItem
                key={producto.id}   
                item={producto}     
                sumar={sumar}      
                restar={restar}
                eliminar={eliminar}
              />
            ))}
          </div>

          <CartSummary
            subtotal={subtotal}
            envio={envio}
            onCheckout={() => alert('checkout no implementado ')}
          />
        </div>
      )}
    </main>
  );
};

export default ShoppingCartView;
