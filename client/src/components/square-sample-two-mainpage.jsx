import { ImageSampleTwoMainpage } from "./image-sample-two-mainpage";
import { formatearPrecio } from "../utils/precio";
import "./square-sample-two-mainpage.css";

export const SquareSampleTwoMainpage = ({ nombre, precio, precioFinal, descuento, imagen }) => {
  // Si el producto tiene descuento se muestra el precio original tachado y el porcentaje.
  const tieneDescuento =
    descuento > 0 && typeof precioFinal === "number" && precioFinal < precio;

  return (
    <button className="square-sample-two-mainpage" type="button">
      <ImageSampleTwoMainpage src={imagen} alt={nombre} />
      <span className="square-sample-two-mainpage-nombre">{nombre}</span>

      <span className="square-sample-two-mainpage-precios">
        {tieneDescuento && (
          <span className="square-sample-two-mainpage-precio-original">
            {formatearPrecio(precio)}
          </span>
        )}
        <span className="square-sample-two-mainpage-precio">
          {formatearPrecio(tieneDescuento ? precioFinal : precio)}
        </span>
        {tieneDescuento && (
          <span className="square-sample-two-mainpage-descuento">
            -{Math.round(descuento)}%
          </span>
        )}
      </span>
    </button>
  );
};
