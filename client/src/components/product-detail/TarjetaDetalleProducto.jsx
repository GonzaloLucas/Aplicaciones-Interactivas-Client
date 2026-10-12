import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getJson } from "../../utils/api";
import { URL_PRODUCT_BY_ID } from "../../utils/endpoints";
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
  const [productoSeleccionado, setProductoSeleccionado] = useState();

    useEffect(() => {
    fetch(URL_PRODUCT_BY_ID(id))
        .then((response) => response.json())
        .then((data) => {
        setProductoSeleccionado(data);
        })
        .catch((error) => {
        console.error("Error al cargar el producto:", error);
        });
    }, [id]);

    if (!productoSeleccionado) {
    return <p>Cargando producto...</p>;
    }

  return (
    <>
      <BreadCrumb
        category={productoSeleccionado.category?.name ?? "Sin categoría"}
        productName={productoSeleccionado.name}
      />
      <h1>{productoSeleccionado.name}</h1>
      <GaleriaDetalle listaImagenes={productoSeleccionado.images} />
      <DescripcionProducto descripcion={productoSeleccionado.description} />
      <PrecioProducto precio={productoSeleccionado.price} />
      <StockDisponible stock={productoSeleccionado.stock} />
      <Cantidad stockDisponible={productoSeleccionado.stock} />
      <Beneficios />
      <BotonAgregarCarrito
        productId={productoSeleccionado.id}
        stock={productoSeleccionado.stock}
      />
    </>
  );
}
