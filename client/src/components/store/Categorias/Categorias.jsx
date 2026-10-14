import "./Categorias.css";
import {
  useIrASeccion,
  ID_SECCION_CATEGORIAS,
} from "../../../utils/navegacion";

export const BotonCategorias = () => {
  const irASeccion = useIrASeccion();

  return (
    <div className="store-categories-button">
      <button
        className="store-categories-button__categorias-boton"
        type="button"
        onClick={() => irASeccion(ID_SECCION_CATEGORIAS)}
      >
        Categorías
      </button>
    </div>
  );
};
