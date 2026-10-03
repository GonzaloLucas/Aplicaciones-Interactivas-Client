import { SquareSampleTwoMainpage } from "./square-sample-two-mainpage";
import "./product-explorer-mainpage.css";

// Datos de prueba. Más adelante van a venir del backend.
const productosDePrueba = [
  { id: 1, nombre: "Producto 1", precio: 0, imagen: null },
  { id: 2, nombre: "Producto 2", precio: 0, imagen: null },
  { id: 3, nombre: "Producto 3", precio: 0, imagen: null },
  { id: 4, nombre: "Producto 4", precio: 0, imagen: null },
  { id: 5, nombre: "Producto 5", precio: 0, imagen: null },
  { id: 6, nombre: "Producto 6", precio: 0, imagen: null },
  { id: 7, nombre: "Producto 7", precio: 0, imagen: null },
  { id: 8, nombre: "Producto 8", precio: 0, imagen: null },
];

export const ProductExplorerMainpage = () => {
  return (
    <section className="product-explorer-mainpage">
      <h2 className="product-explorer-mainpage-titulo">Vea nuestros productos</h2>

      <div className="product-explorer-mainpage-lista">
        {productosDePrueba.map((producto) => (
          <SquareSampleTwoMainpage
            key={producto.id}
            nombre={producto.nombre}
            precio={producto.precio}
            imagen={producto.imagen}
          />
        ))}
      </div>
    </section>
  );
};