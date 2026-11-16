import "./TarjetaDetalleProducto.css";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchProductById } from "../../redux/productsSlice";
import GaleriaDetalle from "./GaleriaDetalle";
import DescripcionProducto from "./DescripcionProducto";
import PrecioProducto from "./PrecioProducto";
import StockDisponible from "./StockDisponible";
import BotonAgregarCarrito from "./BotonAgregarCarrito";
import BreadCrumb from "./BreadCrumb";
import Beneficios from "./Beneficios";
import Cantidad from "./Cantidad";
export default function TarjetaDetalleProducto() {
  const { id } = useParams();
  const { selectedProduct, loading } = useSelector((state) => state.products);
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const itemEnCarrito = items.find(
    (item) => String(item.productId) === String(selectedProduct.id));
    
    const [cantidad, setCantidad] = useState(itemEnCarrito ? itemEnCarrito.quantity : 1);
  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  useEffect(() => {
    setCantidad(itemEnCarrito ? itemEnCarrito.quantity : 1);
  }, [itemEnCarrito]);

  const productoSeleccionado =
    selectedProduct && String(selectedProduct.id) === String(id)
      ? selectedProduct
      : null;

  if (loading || !productoSeleccionado) {
    return <p className="product-detail-card-message">Cargando producto...</p>;
  }

  return (
    <section className="product-detail-card">
      <BreadCrumb
        category={productoSeleccionado.category?.name ?? "Sin categoría"}
        productName={productoSeleccionado.name}
      />
      <div className="product-detail-card-content">
        <GaleriaDetalle listaImagenes={productoSeleccionado.images ?? []} />
        <div className="product-detail-card-info">
          <h1>{productoSeleccionado.name}</h1>
          <PrecioProducto
            precio={productoSeleccionado.price}
            descuento={productoSeleccionado.discountPercentage}
            precioFinal={productoSeleccionado.finalPrice}
          />
          <StockDisponible stock={productoSeleccionado.stock} />
          <DescripcionProducto descripcion={productoSeleccionado.description} />
          <div className="product-detail-card-purchase">
            <Cantidad
              cantidad={cantidad}
              setCantidad={setCantidad}
              stockDisponible={productoSeleccionado.stock}
            />
            <BotonAgregarCarrito
              productId={productoSeleccionado.id}
              quantity={cantidad}
              stock={productoSeleccionado.stock}
              itemEnCarrito={itemEnCarrito}
            />
          </div>
          <Beneficios />
        </div>
      </div>
    </section>
  );
}
