import { ProductExplorerMainpage } from "../../components/ProductExplorerMainpage";
import TarjetaDetalleProducto from "../../components/product-detail/TarjetaDetalleProducto";
import { useParams } from "react-router-dom";

export default function ProductDetailView() {
  const {id} = useParams();
  return (
    <div>
      <TarjetaDetalleProducto />
      <ProductExplorerMainpage productoExcluido={id} />

    </div>
  );
}
