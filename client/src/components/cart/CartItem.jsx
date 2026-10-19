// src/components/cart/CartItem.jsx
// Una fila del carrito = un producto.
// "item" tiene los mismos campos que manda el backend:
//   productId, name, price (ya con descuento), originalPrice, discountPercentage, quantity, portadaBase64
import './CartItem.css';
import { formatearPrecio } from '../../utils/cart';
import { PLACEHOLDER, imagenDesdeBase64 } from '../../utils/imagenes';

const CartItem = ({ item, sumar, restar, eliminar }) => {
  return (
    <div className="cart-item">
      {/* Si la foto falla al cargar, se muestra el placeholder */}
      <img
        src={imagenDesdeBase64(item.portadaBase64)}
        onError={(e) => { e.target.src = PLACEHOLDER; }}
        alt={item.name}
        className="cart-item-image"
      />

      <div className="cart-item-info">
        <h4>{item.name}</h4>
        {/* Solo se muestra si el producto tiene descuento */}
        {item.discountPercentage > 0 && (
          <p className="cart-item-discount">
            <s>${formatearPrecio(item.originalPrice)}</s>
            <span className="discount-tag">-{item.discountPercentage}%</span>
          </p>
        )}
        <p>Precio: ${formatearPrecio(item.price)}</p>
      </div>

      <div className="cart-item-actions">
        <button onClick={() => restar(item.productId)} aria-label="Restar uno">-</button>
        <span>{item.quantity}</span>
        <button onClick={() => sumar(item.productId)} aria-label="Sumar uno">+</button>
      </div>

      <p className="cart-item-subtotal">
        ${formatearPrecio(item.price * item.quantity)}
      </p>

      <button className="delete-btn" onClick={() => eliminar(item.productId)}>
        Eliminar
      </button>
    </div>
  );
};

export default CartItem;
