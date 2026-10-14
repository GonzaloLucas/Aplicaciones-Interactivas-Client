import "./Cantidad.css";

export default function Cantidad({ cantidad, setCantidad, stockDisponible }) {
  return (
    <div className="product-detail-quantity">
      <span className="product-detail-quantity-label">Cantidad:</span>
      <button
        className="product-detail-quantity-button"
        type="button"
        onClick={() => setCantidad(cantidad - 1)}
        disabled={cantidad <= 1}
        aria-label="Disminuir cantidad"
      >
        -
      </button>

      <span>{cantidad}</span>
      
      <button
        className="product-detail-quantity-button"
        type="button"
        onClick={() => setCantidad(cantidad + 1)}
        disabled={cantidad >= stockDisponible}
        aria-label="Aumentar cantidad"
      >
        +
      </button>
    </div>
  );
}
