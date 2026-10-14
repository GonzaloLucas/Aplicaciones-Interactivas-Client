import "./BotonProductos.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useIrASeccion, ID_SECCION_PRODUCTOS } from "../../../utils/navegacion";

export const BotonProductos = () => {
  const irASeccion = useIrASeccion();

  return (
    <div className="Productos">
      <button
        className="store-products-button__productos-boton"
        onClick={() => irASeccion(ID_SECCION_PRODUCTOS)}
      >
        Productos
      </button>
    </div>
  );
};
