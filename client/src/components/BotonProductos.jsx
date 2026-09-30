import { useState, useRef, useEffect } from "react";
import "./BotonProductos.css";

export const BotonProductos = () => {
  const [abierto, setAbierto] = useState(false);
  const contenedorRef = useRef(null);

  return (
    <div className="Productos" ref={contenedorRef}>
      <button
        className="Productos-boton"
        onClick={() => setAbierto(!abierto)}
        aria-expanded={abierto}
        aria-haspopup="true"
      >
        Productos
      </button>

      {abierto && <div></div>}
    </div>
  );
};