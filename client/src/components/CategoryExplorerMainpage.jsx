import "./category-explorer-mainpage.css";
import { useEffect, useState } from "react";
import { SectionHeaderMainpage } from "./section-header-mainpage";
import { CategorySquare } from "./CategorySquare";
import { getJson } from "../utils/api";
import { URL_CATEGORIES, URL_PRODUCTS_BY_CATEGORY } from "../utils/endpoints";
import { base64ToImageSrc } from "../utils/imagen";
import { ID_SECCION_CATEGORIAS } from "../utils/navegacion";
import BotonMostrarMas from "./store/BotonMostrarMas/BotonMostrarMas";

const CANTIDAD_CATEGORIAS_INICIALES = 3;

// Trae la portada de UN producto de la categoría (size=1 para no bajar todos los productos).
// Si la categoría no tiene productos, el backend responde { message: "..." } sin "content".
const obtenerPortada = (categoriaId) =>
  getJson(URL_PRODUCTS_BY_CATEGORY(categoriaId), {
    params: { page: 0, size: 1 },
  })
    .then((data) => base64ToImageSrc(data?.content?.[0]?.portadaBase64))
    .catch(() => null);

export const CategoryExplorerMainpage = () => {
  const [categorias, setCategorias] = useState([]);
  const [estado, setEstado] = useState("cargando"); // "cargando" | "listo" | "error"

  useEffect(() => {
    // Indica si el componente sigue montado; evita actualizar el estado después de desmontarse.
    let activo = true;

    fetch(URL_CATEGORIES)
      .then((response) => response.json())
      .then((data) => {
        if (!activo) return;

        const lista = (data.content ?? []).map((categoria) => ({
          id: categoria.id,
          nombre: categoria.name,
          imagen: null,
        }));

        // Primero se muestran las tarjetas y después cada imagen aparece cuando llega.
        setCategorias(lista);
        setEstado("listo");

        lista.forEach((categoria) => {
          obtenerPortada(categoria.id).then((imagen) => {
            if (!activo) return;
            setCategorias((actuales) =>
              actuales.map((c) =>
                c.id === categoria.id ? { ...c, imagen } : c
              )
            );
          });
        });
      })
      .catch((error) => {
        if (!activo) return;
        console.error("No se pudieron cargar las categorías:", error);
        setEstado("error");
      });

    return () => {
      activo = false;
    };
  }, []);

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
              imagen={categoria.imagen}
            />
          ))}
        </div>
      )}
      <BotonMostrarMas mostrarMas={mostrarMas} setMostrarMas={() => setMostrarMas(!mostrarMas)} />
    </section>
  );
};
