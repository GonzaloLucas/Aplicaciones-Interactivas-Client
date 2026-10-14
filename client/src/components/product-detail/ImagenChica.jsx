import "./ImagenChica.css";
import { base64ToImageSrc } from "../../utils/imagen.js";
export default function ImagenChica({ file, onClick }) {
  const imagen = base64ToImageSrc(file);

  return (
    <button
      className="product-detail-image-thumbnail"
      type="button"
      onClick={() => onClick(file)}
    >
      <img src={imagen} alt="Vista previa del producto" />
    </button>
  );
}
