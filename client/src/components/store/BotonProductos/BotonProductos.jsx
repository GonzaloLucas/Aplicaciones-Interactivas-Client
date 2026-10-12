import "./BotonProductos.css";
import { useState } from "react";

export const BotonProductos = () => {
  const [abierto, setAbierto] = useState(false);
  return (
    <div className="Productos">
      <button
        className="store-products-button__productos-boton"
        onClick={() => setAbierto(!abierto)}
      >
        Productos
      </button>

      {abierto && <div></div>}
    </div>
  );
};
