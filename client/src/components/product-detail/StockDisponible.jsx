import "./StockDisponible.css";

export default function StockDisponible({ stock }) {
  return (
    <div className="product-detail-stock">
      <span className="product-detail-stock-dot" aria-hidden="true" />
      {stock > 0 && (
        <span>En Stock ({stock} unidades disponibles para despacho hoy)</span>
      )}
      {stock <= 0 && <span>No disponible</span>}
    </div>
  );
}
