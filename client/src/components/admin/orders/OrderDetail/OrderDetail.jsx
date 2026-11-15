import "./OrderDetail.css";
import Button from "../../../common/Button/Button";
import Table from "../../../common/Table/Table";
import { money } from "../../../../utils/formatters";
import { orderDate, orderStatus } from "../../../../utils/orderFormat";

export default function OrderDetail({ order, onClose }) {
  return (
    <section className="order-detail">
      <h2>Pedido #{order.id}</h2>
      <dl>
        <dt>Cliente</dt>
        <dd>{order.userName || "Sin cliente"}</dd>
        <dt>Fecha</dt>
        <dd>{orderDate(order.createdAt)}</dd>
        <dt>Estado</dt>
        <dd>{orderStatus(order.status)}</dd>
      </dl>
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
          item.originalUnitPrice == null || item.discountPercentage == null
      ) && (
        <p className="order-detail__muted">
          —: dato no registrado en esta orden.
        </p>
      )}
      {!order.details?.length && (
        <p className="order-detail__muted">
          Este pedido no tiene artículos registrados.
        </p>
      )}
      <div className="order-detail__total">
        <span>Total del pedido</span>
        <strong>{money(order.total)}</strong>
      </div>
      <div className="order-detail__actions">
        <Button variant="secondary" onClick={onClose}>
          Cerrar
        </Button>
      </div>
    </section>
  );
}
