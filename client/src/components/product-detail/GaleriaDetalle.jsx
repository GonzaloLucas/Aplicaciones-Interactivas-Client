import "./GaleriaDetalle.css";
import { useEffect, useState } from "react";
import ImagenGrande from "./ImagenGrande";
import ListaImagenesChicas from "./ListaImagenesChicas";
/**
 * Obtiene la primera imagen de la lista o devuelve null si no existe ninguna imagen.
 */
function obtenerArchivoPrimeraImagen(listaImagenes) {
  if (listaImagenes.length === 0) {
    return null;
  }

  const primeraImagen = listaImagenes[0];

  if (!primeraImagen || !primeraImagen.file) {
    return null;
  }

  return primeraImagen.file;
}

export default function GaleriaDetalle({ listaImagenes = [] }) {
  const [imagenActiva, setImagenActiva] = useState(() =>
    obtenerArchivoPrimeraImagen(listaImagenes)
  );

  useEffect(() => {
    setImagenActiva(obtenerArchivoPrimeraImagen(listaImagenes));
  }, [listaImagenes]);

  if (listaImagenes.length === 0) {
    return (
      <p className="product-detail-gallery-empty">
        El producto no tiene imágenes
      </p>
    );
  }

  return (
    <section
      className="product-detail-gallery"
      aria-label="Galería del producto"
    >
      <ImagenGrande imagenActiva={imagenActiva} />
      <ListaImagenesChicas imagenes={listaImagenes} onClick={setImagenActiva} />
    </section>
  );
}
