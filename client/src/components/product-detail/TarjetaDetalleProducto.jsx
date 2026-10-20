import "./TarjetaDetalleProducto.css";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProduct } from "../../services/productsService";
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
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const [cantidad, setCantidad] = useState(1);

  useEffect(() => {
    let activo = true;

    getProduct(id)
      .then((data) => {
        if (activo) setProductoSeleccionado(data);
      })
      .catch((error) => {
        console.error("Error al cargar el producto:", error);
      });

    return () => {
      activo = false;
    };
  }, [id]);

  if (!productoSeleccionado) {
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
            />
          </div>
          <Beneficios />
        </div>
      </div>
    </section>
  );
}
