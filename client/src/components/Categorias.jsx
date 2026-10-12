import { useIrASeccion, ID_SECCION_CATEGORIAS } from "../utils/navegacion";
import "./Categorias.css";

export const BotonCategorias = () => {
  const irASeccion = useIrASeccion();

  return (
    <div className="Categorias">
      <button
        className="Categorias-boton"
        type="button"
        onClick={() => irASeccion(ID_SECCION_CATEGORIAS)}
      >
        Categorías
      </button>
    </div>
  );
};