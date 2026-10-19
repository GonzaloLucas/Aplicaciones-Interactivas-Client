import "./Beneficio.css";
export default function Beneficio({ title, icono }) {
  return (
    <div className="product-detail-benefit">
      <span className="product-detail-benefit-icon" aria-hidden="true">
        {icono}
      </span>
      <h3>{title}</h3>
    </div>
  );
}
