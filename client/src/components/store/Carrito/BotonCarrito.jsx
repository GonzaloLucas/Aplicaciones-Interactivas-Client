import "./BotonCarrito.css";
import carrito from "../../../assets/carrito.png";
import { useNavigate } from "react-router-dom";

export const BotonCarrito = () => {
  const navigate = useNavigate();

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
    </button>
  );
};