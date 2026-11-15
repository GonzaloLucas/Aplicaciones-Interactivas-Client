import "./MyOrders.css";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { money } from "../../utils/formatters";
import { orderDate, orderStatus } from "../../utils/orderFormat";
import Loader from "../../components/common/Loader/Loader";
import Alert from "../../components/common/Alert/Alert";
import RefreshButton from "../../components/common/RefreshButton/RefreshButton";
import Table from "../../components/common/Table/Table";
import { fetchMyOrders } from "../../redux/ordersSlice";

export default function MyOrders() {
  const dispatch = useDispatch();
  const {
    myItems: orders,
    loading,
    error,
  } = useSelector((state) => state.orders);

  const reload = () => dispatch(fetchMyOrders());

  useEffect(() => {
    dispatch(fetchMyOrders());
  }, [dispatch]);

  return (
    <main className="my-orders">
      <div className="my-orders__heading">
        <div>
          <h1>Mis órdenes</h1>
          <p>Consultá el detalle y el estado de tus compras.</p>
        </div>
        <RefreshButton
          onClick={reload}
          loading={loading}
          label="Actualizar mis órdenes"
        />
      </div>
      {error && (
        <Alert onRetry={reload} disabled={loading}>
          {error}
        </Alert>
      )}
      {loading ? (
        <Loader text="Cargando tus órdenes…" />
      ) : (
        !error &&
        (orders.length ? (
          orders.map((order) => (
            <details className="my-orders__order" key={order.id}>
              <summary>
                <strong>Orden #{order.id}</strong>
                <span>{orderDate(order.createdAt)}</span>
                <span>{orderStatus(order.status)}</span>
                <strong>{money(order.total)}</strong>
              </summary>
              <Table variant="plain">
                <thead>
                  <tr>
                    <th>PRODUCTO</th>
                    <th>CANTIDAD</th>
                    <th>PRECIO ORIGINAL</th>
                    <th>DESCUENTO</th>
                    <th>PRECIO DE COMPRA</th>
                    <th>SUBTOTAL</th>
                  </tr>
                </thead>
                <tbody>
                  {(order.details || []).map((item, index) => (
                    <tr key={index}>
                      <td>{item.productName}</td>
                      <td>{item.quantity}</td>
                      <td>
                        {item.originalUnitPrice == null
                          ? "—"
                          : money(item.originalUnitPrice)}
                      </td>
                      <td>
                        {item.discountPercentage == null
                          ? "—"
                          : `${item.discountPercentage}%`}
                      </td>
                      <td>{money(item.unitPrice)}</td>
                      <td>{money(item.subtotal)}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
              {(order.details || []).some(
                (item) =>
                  item.originalUnitPrice == null ||
                  item.discountPercentage == null
              ) && <p>—: dato no registrado en esta orden.</p>}
              {!order.details?.length && (
                <p>Esta orden no tiene artículos registrados.</p>
              )}
            </details>
          ))
        ) : (
          <div className="my-orders__empty">
            <p>Todavía no tenés órdenes.</p>
            <Link to="/">Ir a la tienda</Link>
          </div>
        ))
      )}
    </main>
  );
}
