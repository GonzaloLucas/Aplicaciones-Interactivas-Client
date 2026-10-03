import { SquareSampleOneMainpage } from "./square-sample-one-mainpage";
import "./category-explorer-mainpage.css";

// Datos de prueba. Más adelante van a venir del backend.
const categoriasDePrueba = [
  { id: 1, nombre: "Categoría 1", imagen: null },
  { id: 2, nombre: "Categoría 2", imagen: null },
  { id: 3, nombre: "Categoría 3", imagen: null },
  { id: 4, nombre: "Categoría 4", imagen: null },
  { id: 5, nombre: "Categoría 5", imagen: null },
];

export const CategoryExplorerMainpage = () => {
  return (
    <section className="category-explorer-mainpage">
      <h2 className="category-explorer-mainpage-titulo">Explorar por Categoría</h2>

      <div className="category-explorer-mainpage-lista">
        {categoriasDePrueba.map((categoria) => (
          <SquareSampleOneMainpage
            key={categoria.id}
            nombre={categoria.nombre}
            imagen={categoria.imagen}
          />
        ))}
      </div>
    </section>
  );
};