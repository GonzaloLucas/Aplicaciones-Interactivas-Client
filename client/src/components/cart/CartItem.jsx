// src/components/cart/CartItem.jsx
// Una fila del carrito = un producto.
// "item" tiene los mismos campos que manda el backend:
//   productId, name, price (ya con descuento), originalPrice, discountPercentage, quantity, portadaBase64
import './CartItem.css';
import { formatearPrecio } from '../../utils/cart';
import { PLACEHOLDER, imagenDesdeBase64 } from '../../utils/imagenes';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateItemQuantity } from '../../redux/cartSlice';
import { useNavigate } from 'react-router-dom';

const CartItem = ({ item }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {items} = useSelector((state) => state.products);
  const producto = items.find((p) => p.id === item.productId);

  return (
    <div className="cart-item">
      {/* Si la foto falla al cargar, se muestra el placeholder */}
      <img
        src={imagenDesdeBase64(item.portadaBase64)}
        onError={(e) => { e.target.src = PLACEHOLDER; }}
        onClick={() => {navigate(`/product-detail/${item.productId}`);}}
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
        <button
          onClick={() => dispatch(updateItemQuantity({ id: item.productId, quantity: item.quantity - 1 }))}
          disabled={item.quantity <= 1}
          aria-label="Restar uno"
        >
          -
        </button>
        <span>{item.quantity}</span>
        <button
          onClick={() => dispatch(updateItemQuantity({ id: item.productId, quantity: item.quantity + 1 }))}
          disabled={item.quantity >= producto.stock}
          aria-label="Sumar uno"
        >
          +
        </button>
      </div>

      <p className="cart-item-subtotal">
        ${formatearPrecio(item.price * item.quantity)}
      </p>

      <button className="delete-btn" onClick={() => dispatch(removeItem(item.productId))}>
        Eliminar
      </button>
    </div>
  );
};

export default CartItem;
