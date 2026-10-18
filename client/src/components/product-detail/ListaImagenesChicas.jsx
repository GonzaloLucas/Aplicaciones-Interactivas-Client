import "./ListaImagenesChicas.css";
import ImagenChica from "./ImagenChica";
export default function ListaImagenesChicas({ imagenes, onClick }) {
  return (
    <div className="product-detail-thumbnails">
      {imagenes.map((imagen) => (
        <ImagenChica file={imagen.file} onClick={() => onClick(imagen.file)} key={imagen.id} />
      ))}
    </div>
  );
}
