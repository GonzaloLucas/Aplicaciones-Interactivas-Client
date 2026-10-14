import "./BotonCarrito.css";
import carrito from "../assets/carrito.png";
export const BotonCarrito = () => {
  return (
    <button className="BotonCarrito" aria-label="Carrito de compras">
      <img src={carrito} alt="" />
    </button>
  );
};
