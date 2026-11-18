import "./category-explorer-mainpage.css";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { SectionHeaderMainpage } from "./section-header-mainpage";
import { CategorySquare } from "./CategorySquare";
import { fetchCategories } from "../redux/categoriesSlice";
import { base64ToImageSrc } from "../utils/imagen";
import { ID_SECCION_CATEGORIAS } from "../utils/navegacion";

const CANTIDAD_CATEGORIAS_VISIBLES = 3;

export const CategoryExplorerMainpage = () => {
  const dispatch = useDispatch();
  const {
    categories: categorias,
    loading,
    error,
  } = useSelector((state) => state.categories);

  const [indiceActual, setIndiceActual] = useState(0);

  // Solo consulta al backend si las categorías aún no están cargadas en el store global.
  useEffect(() => {
    if (categorias.length === 0) {
      dispatch(fetchCategories());
    }
  }, [dispatch, categorias.length]);

  const indiceMaximo = Math.max(
    0,
    categorias.length - CANTIDAD_CATEGORIAS_VISIBLES
  );
  const indiceSeguro = Math.min(indiceActual, indiceMaximo);

  const handleAnterior = () => {
    setIndiceActual((indicePrevio) => Math.max(0, indicePrevio - 1));
  };

  const handleSiguiente = () => {
    setIndiceActual((indicePrevio) =>
      Math.min(indiceMaximo, indicePrevio + 1)
    );
  };

  return (
    <section id={ID_SECCION_CATEGORIAS} className="category-explorer-mainpage">
      <SectionHeaderMainpage titulo="Explorar por Categoría" />

      {loading && categorias.length === 0 && (
        <p className="category-explorer-mainpage-mensaje">
          Cargando categorías...
        </p>
      )}

      {error && categorias.length === 0 && (
        <p className="category-explorer-mainpage-mensaje">
          No se pudieron cargar las categorías. Verificá que el servidor esté
          activo.
        </p>
      )}

      {!loading && !error && categorias.length === 0 && (
        <p className="category-explorer-mainpage-mensaje">
          Todavía no hay categorías.
        </p>
      )}

      {categorias.length > 0 && (
        <div className="category-explorer-mainpage-carrusel">
          <button
            type="button"
            className="category-explorer-mainpage-flecha"
            onClick={handleAnterior}
            disabled={indiceSeguro === 0}
            aria-label="Categorías anteriores"
          >
            &#8249;
          </button>

          <div className="category-explorer-mainpage-ventana">
            <div
              className="category-explorer-mainpage-lista"
              style={{ "--indice-carrusel": indiceSeguro }}
            >
              {categorias.map((categoria) => (
                <CategorySquare
                  key={categoria.id}
                  categoryId={categoria.id}
                  nombre={categoria.name}
                  imagen={base64ToImageSrc(categoria.imageBase64)}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            className="category-explorer-mainpage-flecha"
            onClick={handleSiguiente}
            disabled={indiceSeguro >= indiceMaximo}
            aria-label="Categorías siguientes"
          >
            &#8250;
          </button>
        </div>
      )}
    </section>
  );
};
