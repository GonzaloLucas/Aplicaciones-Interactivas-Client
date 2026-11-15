import "./category-explorer-mainpage.css";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { SectionHeaderMainpage } from "./section-header-mainpage";
import { CategorySquare } from "./CategorySquare";
import { fetchCategories } from "../redux/categoriesSlice";
import { fetchProductsByCategory } from "../redux/productsSlice";
import { base64ToImageSrc } from "../utils/imagen";
import { ID_SECCION_CATEGORIAS } from "../utils/navegacion";
import BotonMostrarMas from "./store/BotonMostrarMas/BotonMostrarMas";

const CANTIDAD_CATEGORIAS_INICIALES = 3;

export const CategoryExplorerMainpage = () => {
  const { categoryProducts } = useSelector((state) => state.products);
  const dispatch = useDispatch();
  const {
    categories: categorias,
    loading,
    error,
  } = useSelector((state) => state.categories);

  useEffect(() => {
    dispatch(fetchCategories())
      .unwrap()
      .then((categorias) => {
        categorias.forEach((categoria) => {
          dispatch(
            fetchProductsByCategory({
              categoryId: categoria.id,
              page: 0,
              size: 1,
            })
          );
        });
      })
      .catch(() => {
        // El error ya queda guardado en el slice de categorías.
      });
  }, [dispatch]);

  const [mostrarMas, setMostrarMas] = useState(false);
  const categoriasVisibles = mostrarMas
    ? categorias
    : categorias.slice(0, CANTIDAD_CATEGORIAS_INICIALES);

  return (
    <section id={ID_SECCION_CATEGORIAS} className="category-explorer-mainpage">
      <SectionHeaderMainpage titulo="Explorar por Categoría" />

      {loading && (
        <p className="category-explorer-mainpage-mensaje">
          Cargando categorías...
        </p>
      )}

      {error && (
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

      {!error && categorias.length > 0 && (
        <div className="category-explorer-mainpage-lista">
          {categoriasVisibles.map((categoria) => (
            <CategorySquare
              key={categoria.id}
              categoryId={categoria.id}
              nombre={categoria.name}
              imagen={base64ToImageSrc(
                categoryProducts[categoria.id]?.[0]?.portadaBase64
              )}
            />
          ))}
        </div>
      )}
      {!error && categorias.length > CANTIDAD_CATEGORIAS_INICIALES && (
        <BotonMostrarMas
          mostrarMas={mostrarMas}
          setMostrarMas={() => setMostrarMas(!mostrarMas)}
        />
      )}
    </section>
  );
};
