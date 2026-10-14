import "./BarraBusqueda.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const BarraBusqueda = () => {
  const [texto, setTexto] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    // Navegamos a /search y enviamos el texto de forma "invisible" en el estado de la ruta
    navigate("/search", { state: { searchTerm: texto.trim() } });
  };

  return (
    <div className="store-search">
      <form onSubmit={handleSearch} style={{ width: '100%' }}>
        <input
          className="store-search__busqueda-input"
          type="search"
          placeholder="Buscar productos..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
      </form>
    </div>
  );
};