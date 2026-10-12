import { base64ToImageSrc } from "../../utils/imagen.js";

export default function ImagenGrande({ imagenActiva }) {
  if (!imagenActiva) {
    return <div role="status">Este producto no tiene imágenes.</div>;
  }

  return <img src={base64ToImageSrc(imagenActiva)} alt="Producto" />;
}
