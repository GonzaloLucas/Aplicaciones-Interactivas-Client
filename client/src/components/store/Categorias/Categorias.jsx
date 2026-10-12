import "./Categorias.css";
import { useState, useRef, useEffect } from "react";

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
    <div className="store-categories-button" ref={contenedorRef}>
      <button
        className="store-categories-button__categorias-boton"
        onClick={() => setAbierto(!abierto)}
      >
        Categorías
      </button>

      {abierto && (
        <div className="store-categories-button__categorias-panel"></div>
      )}
    </div>
  );
};
