import React from "react";
import { useState } from "react";

export default function Cantidad({ stockDisponible }) {
  const [cantidad, setCantidad] = useState(1);

  return (
    <>
      <button
        onClick={() => setCantidad(cantidad - 1)}
        disabled={cantidad === 1}
        aria-label="Disminuir cantidad"
      >
        -
      </button>

      <span>{cantidad}</span>
      
      <button
        onClick={() => setCantidad(cantidad + 1)}
        disabled={cantidad === stockDisponible}
        aria-label="Aumentar cantidad"
      >
        +
      </button>
    </>
  );
}
