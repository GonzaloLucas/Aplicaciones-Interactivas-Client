import { useIrASeccion, ID_SECCION_PRODUCTOS } from "../utils/navegacion";
import "./BotonProductos.css";

export const BotonProductos = () => {
  const irASeccion = useIrASeccion();

  return (
    <div className="Productos">
      <button
        className="Productos-boton"
        type="button"
        onClick={() => irASeccion(ID_SECCION_PRODUCTOS)}
      >
        Productos
      </button>
    </div>
  );
};