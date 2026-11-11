import "./BotonCarrito.css";
import carrito from "../../../assets/carrito.png";
import { useNavigate } from "react-router-dom";
import {useSelector} from "react-redux";

export const BotonCarrito = () => {
  const navigate = useNavigate();
  const cantidad = useSelector((state) => state.cart.items.reduce((total, item) => total + item.quantity, 0));

  const handleClick = () => {
    navigate("/cart");
  };

  return (
    <button
      className="BotonCarrito"
      type="button"
      onClick={handleClick}
      aria-label="Carrito de compras"
    >
      <img src={carrito} alt="" />
      {cantidad > 0 && (
        <span className="BotonCarrito-badge" aria-hidden="true">
          {cantidad > 99 ? "99+" : cantidad}
        </span>
      )}
    </button>
  );
};