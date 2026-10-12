import "./BarraBusqueda.css";
import { useState } from "react";

export const BarraBusqueda = () => {
  const [texto, setTexto] = useState("");
  return (
    <div className="store-search">
      <input
        className="store-search__busqueda-input"
        type="search"
        placeholder="Buscar productos..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
    </div>
  );
};
