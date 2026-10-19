import "./ProductSquare.css";
import { useNavigate } from "react-router-dom";
import { ImageSampleTwoMainpage } from "./image-sample-two-mainpage";
import { formatearPrecio } from "../utils/precio";
export const ProductSquare = ({
  id,
  nombre,
  precio,
  precioFinal,
  descuento,
  imagen,
}) => {
  const navigate = useNavigate();

  // Si el producto tiene descuento se muestra el precio original tachado y el porcentaje.
  const tieneDescuento =
    descuento > 0 && typeof precioFinal === "number" && precioFinal < precio;

  const handleClick = () => {
    navigate(`/product-detail/${id}`);
  };

  return (
    <button
      className="square-sample-two-mainpage"
      type="button"
      onClick={handleClick}
    >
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
