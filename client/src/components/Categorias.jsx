import { useState, useRef, useEffect } from "react";
import "./Categorias.css";

export const BotonCategorias = () => {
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
    <div className="Categorias" ref={contenedorRef}>
      <button
        className="Categorias-boton"
        onClick={() => setAbierto(!abierto)}
        aria-expanded={abierto}
        aria-haspopup="true"
      >
        Categorías
      </button>

      {abierto && <div className="Categorias-panel"></div>}
    </div>
  );
};