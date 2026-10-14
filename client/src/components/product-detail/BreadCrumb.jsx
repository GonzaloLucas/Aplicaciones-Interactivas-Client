import "./BreadCrumb.css";

export default function BreadCrumb({ category, productName }) {
  return (
    <nav className="product-detail-breadcrumb" aria-label="Migas de pan">
      <span>{category}</span>
      <span aria-hidden="true">/</span>
      <strong>{productName}</strong>
    </nav>
  );
}
