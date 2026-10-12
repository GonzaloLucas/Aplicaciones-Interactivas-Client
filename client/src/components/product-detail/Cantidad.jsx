export default function Cantidad({ cantidad, setCantidad, stockDisponible }) {
  return (
    <>
      <button
        type="button"
        onClick={() => setCantidad(cantidad - 1)}
        disabled={cantidad <= 1}
        aria-label="Disminuir cantidad"
      >
        -
      </button>

      <span>{cantidad}</span>
      
      <button
        type="button"
        onClick={() => setCantidad(cantidad + 1)}
        disabled={cantidad >= stockDisponible}
        aria-label="Aumentar cantidad"
      >
        +
      </button>
    </>
  );
}
