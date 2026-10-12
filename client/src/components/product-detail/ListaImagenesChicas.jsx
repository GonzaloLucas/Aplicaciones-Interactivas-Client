import ImagenChica from "./ImagenChica";
import "./ListaImagenesChicas.css";

export default function ListaImagenesChicas({ imagenes, onClick }) {
  return (
    <div className="product-detail-thumbnails">
      {imagenes.map((imagen) => (
        <ImagenChica
          file={imagen.file}
          onClick={onClick}
          key={imagen.id}
        />
      ))}
    </div>
  );
}
