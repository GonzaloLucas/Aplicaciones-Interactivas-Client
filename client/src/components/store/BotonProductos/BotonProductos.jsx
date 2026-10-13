import "./BotonProductos.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const BotonProductos = () => {
  const [abierto, setAbierto] = useState(false);
  const navigate = useNavigate()
  const handleClick = () => {
    navigate(`/search`)
  }
  return (
    <div className="Productos">
      <button
        className="store-products-button__productos-boton"
        onClick={handleClick}
      >
        Productos
      </button>

      {abierto && <div></div>}
    </div>
  );
};
