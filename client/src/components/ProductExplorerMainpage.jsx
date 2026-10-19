import "./product-explorer-mainpage.css";
import { useEffect, useState } from "react";
import { SectionHeaderMainpage } from "./section-header-mainpage";
import { ProductSquare } from "./ProductSquare";
import { URL_PRODUCTS } from "../utils/endpoints";
import { base64ToImageSrc } from "../utils/imagen";
import { ID_SECCION_PRODUCTOS } from "../utils/navegacion";
import BotonMostrarMas from "./store/BotonMostrarMas/BotonMostrarMas";


export const ProductExplorerMainpage = ({productoExcluido}) => {
  const [productos, setProductos] = useState([]);
  const [estado, setEstado] = useState("cargando"); // "cargando" | "listo" | "error"
  const [mostrarMas, setMostrarMas] = useState(false);

  useEffect(() => {

    const cargar = () => {
        fetch(URL_PRODUCTS)

        .then((response) => {
          if (!response.ok) {
            throw new Error(`No se pudieron cargar los productos (${response.status})`);
          }
          return response.json();
        })

        .then((data) => {
        setProductos(
          (data.content ?? []).map((producto) => ({
            id: producto.id,
            nombre: producto.name,
            precio: producto.price,
            precioFinal: producto.finalPrice,
            descuento: producto.discountPercentage,
            imagen: base64ToImageSrc(producto.portadaBase64),
          }))
        );
        setEstado("listo");
      })
      .catch((error) => {
          console.error("No se pudieron cargar los productos:", error);
          setEstado("error");
      });
    };

    cargar();
  }, []);

  const productosFiltrados = productoExcluido
    ? productos.filter((producto) => String(producto.id) !== String(productoExcluido))
    : productos;

  const productosVisibles = mostrarMas ? productosFiltrados : productosFiltrados.slice(0, 6);

  return (
    <section id={ID_SECCION_PRODUCTOS} className="product-explorer-mainpage">
      <SectionHeaderMainpage titulo="Vea nuestros productos" />

      {estado === "cargando" && (
        <p className="product-explorer-mainpage-mensaje">
          Cargando productos...
        </p>
      )}

      {estado === "error" && (
        <p className="product-explorer-mainpage-mensaje">
          No se pudieron cargar los productos. Verificá que el servidor esté
          activo.
        </p>
      )}

      {estado === "listo" && productos.length === 0 && (
        <p className="product-explorer-mainpage-mensaje">
          Todavía no hay productos.
        </p>
      )}

      {productos.length > 0 && (
        <div className="product-explorer-mainpage-lista">
          {productosVisibles.map((producto) => (
            <ProductSquare
              key={producto.id}
              id={producto.id}
              nombre={producto.nombre}
              precio={producto.precio}
              precioFinal={producto.precioFinal}
              descuento={producto.descuento}
              imagen={producto.imagen}
            />
          ))}
        </div>
      )}
      <BotonMostrarMas mostrarMas={mostrarMas} setMostrarMas={() => setMostrarMas(!mostrarMas)} />
    </section>
  );
};
