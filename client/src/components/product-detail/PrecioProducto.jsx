import "./PrecioProducto.css";
export default function PrecioProducto({ precio, precioFinal, descuento }) {
  const tieneDescuento =
    Number(descuento) > 0 &&
    typeof precioFinal === "number" &&
    precioFinal < precio;

  return (
    <div className="product-detail-price">
      <span className="product-detail-price-current">
        ${tieneDescuento ? precioFinal.toFixed(2) : Number(precio).toFixed(2)}
      </span>
      {tieneDescuento && (
        <>
          <span className="product-detail-price-original">
            ${Number(precio).toFixed(2)}
          </span>
          <span className="product-detail-price-discount">
            -{descuento}% AHORRO
          </span>
        </>
      )}
    </div>
  );
}
