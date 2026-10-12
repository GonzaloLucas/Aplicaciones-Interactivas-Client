import "./DescripcionProducto.css";

export default function DescripcionProducto({ descripcion }) {
  return (
    <div className="product-detail-description">
      {descripcion || "Este producto no tiene una descripción disponible."}
    </div>
  );
}
