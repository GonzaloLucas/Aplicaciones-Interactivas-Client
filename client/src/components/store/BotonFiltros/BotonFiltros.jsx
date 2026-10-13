import "./BotonFiltros.css";
import { useState, useRef, useEffect } from "react";

export const BotonFiltros = () => {
  const [abierto, setAbierto] = useState(false);
  const contenedorRef = useRef(null);
  // Cierra el panel al hacer click fuera del componente
  useEffect(() => {
    const cerrarSiClickAfuera = (e) => {
      if (contenedorRef.current && !contenedorRef.current.contains(e.target)) {
        setAbierto(false);
      }
    };
    document.addEventListener("mousedown", cerrarSiClickAfuera);
    return () => document.removeEventListener("mousedown", cerrarSiClickAfuera);
  }, []);
  return (
    <div className="store-filters-button" ref={contenedorRef}>
      <button
        className="store-filters-button__filtros-boton"
        onClick={() => setAbierto(!abierto)}
      >
        Filtros
      </button>

      {abierto && <div className="store-filters-button__filtros-panel"></div>}
    </div>
  );
};
