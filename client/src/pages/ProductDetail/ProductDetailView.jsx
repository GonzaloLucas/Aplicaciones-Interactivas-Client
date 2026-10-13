import { ProductExplorerMainpage } from "../../components/ProductExplorerMainpage";
import TarjetaDetalleProducto from "../../components/product-detail/TarjetaDetalleProducto";
import "./ProductDetailView.css";

export default function ProductDetailView() {
  return (
    <div className="product-detail-view">
      <TarjetaDetalleProducto />
      <ProductExplorerMainpage />

    </div>
  );
}
