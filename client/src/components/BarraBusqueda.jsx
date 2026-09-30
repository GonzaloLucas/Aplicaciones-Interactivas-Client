import { useState } from "react";
import "./BarraBusqueda.css";

export const BarraBusqueda = () => {
  const [texto, setTexto] = useState("");

  return (
    <div className="Busqueda">
      <input
        className="Busqueda-input"
        type="search"
        placeholder="Buscar productos..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        aria-label="Buscar productos"
      />
    </div>
  );
};