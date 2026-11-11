import "./category-explorer-mainpage.css";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { SectionHeaderMainpage } from "./section-header-mainpage";
import { CategorySquare } from "./CategorySquare";
import { getCategories } from "../services/categoriesService";
import { fetchProductsByCategory } from "../redux/productsSlice";
import { base64ToImageSrc } from "../utils/imagen";
import { ID_SECCION_CATEGORIAS } from "../utils/navegacion";
import BotonMostrarMas from "./store/BotonMostrarMas/BotonMostrarMas";

const CANTIDAD_CATEGORIAS_INICIALES = 3;

export const CategoryExplorerMainpage = () => {
  const { categoryProducts } = useSelector((state) => state.products);
  const dispatch = useDispatch();
  const [categorias, setCategorias] = useState([]);
  const [estado, setEstado] = useState("cargando"); // "cargando" | "listo" | "error"

  useEffect(() => {
    let activo = true;

    getCategories().then(
      (data) => {
        if (!activo) return;

        const lista = data.map((categoria) => ({
          id: categoria.id,
          nombre: categoria.name,
        }));

        setCategorias(lista);
        setEstado("listo");

        lista.forEach((categoria) => {
          dispatch(
            fetchProductsByCategory({
              categoryId: categoria.id,
              page: 0,
              size: 1,
            })
          );
        });
      },
      () => {
        if (!activo) return;
        setEstado("error");
      }
    );

    return () => {
      activo = false;
    };
  }, [dispatch]);

  const [mostrarMas, setMostrarMas] = useState(false);
  const categoriasVisibles = mostrarMas
    ? categorias
    : categorias.slice(0, CANTIDAD_CATEGORIAS_INICIALES);

  return (
    <section id={ID_SECCION_CATEGORIAS} className="category-explorer-mainpage">
      <SectionHeaderMainpage titulo="Explorar por Categoría" />

      {estado === "cargando" && (
        <p className="category-explorer-mainpage-mensaje">
          Cargando categorías...
        </p>
      )}

      {estado === "error" && (
        <p className="category-explorer-mainpage-mensaje">
          No se pudieron cargar las categorías. Verificá que el servidor esté
          activo.
        </p>
      )}

      {estado === "listo" && categorias.length === 0 && (
        <p className="category-explorer-mainpage-mensaje">
          Todavía no hay categorías.
        </p>
      )}

      {categorias.length > 0 && (
        <div className="category-explorer-mainpage-lista">
          {categoriasVisibles.map((categoria) => (
            <CategorySquare
              key={categoria.id}
              categoryId={categoria.id}
              nombre={categoria.nombre}
              imagen={base64ToImageSrc(
                categoryProducts[categoria.id]?.[0]?.portadaBase64
              )}
            />
          ))}
        </div>
      )}
      {categorias.length > CANTIDAD_CATEGORIAS_INICIALES && (
        <BotonMostrarMas mostrarMas={mostrarMas} setMostrarMas={() => setMostrarMas(!mostrarMas)} />
      )}
    </section>
  );
};
