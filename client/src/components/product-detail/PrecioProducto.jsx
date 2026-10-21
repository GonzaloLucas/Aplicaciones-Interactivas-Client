import "./PrecioProducto.css";
export default function PrecioProducto({ precio, precioFinal, descuento }) {
  const tieneDescuento = descuento > 0;

  return (
    <div className="product-detail-price">
      <span className="product-detail-price-current">
        ${tieneDescuento ? precioFinal.toFixed(2) : precio.toFixed(2)}
      </span>
      {tieneDescuento && (
        <>
          <span className="product-detail-price-original">
            ${precio.toFixed(2)}
          </span>
          <span className="product-detail-price-discount">
            -{descuento}% AHORRO
          </span>
        </>
      )}
    </div>
  );
}
