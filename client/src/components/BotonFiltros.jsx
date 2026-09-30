import { useState, useRef, useEffect } from "react";
import "./BotonFiltros.css";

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
    <div className="BotonFiltros" ref={contenedorRef}>
      <button
        className="Filtros-boton"
        onClick={() => setAbierto(!abierto)}
        aria-expanded={abierto}
        aria-haspopup="true"
      >
        Filtros
      </button>

      {abierto && <div className="Filtros-panel"></div>}
    </div>
  );
};