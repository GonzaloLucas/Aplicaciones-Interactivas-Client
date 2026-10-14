import "./ImagenGrande.css";
import { base64ToImageSrc } from "../../utils/imagen.js";
export default function ImagenGrande({ imagenActiva }) {
  if (!imagenActiva) {
    return (
      <div className="product-detail-image-empty" role="status">
        Este producto no tiene imágenes.
      </div>
    );
  }

  return (
    <div className="product-detail-image-main">
      <img src={base64ToImageSrc(imagenActiva)} alt="Producto" />
    </div>
  );
}
