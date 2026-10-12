import { base64ToImageSrc } from "../../utils/imagen.js";

export default function ImagenChica({ file, onClick }) {
  const imagen = base64ToImageSrc(file);

  return (
    <img src={imagen} alt="Vista previa del producto" onClick={() => onClick(file)}/>
  );
}
