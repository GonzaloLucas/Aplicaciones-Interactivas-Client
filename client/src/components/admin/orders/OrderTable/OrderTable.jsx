import "./OrderTable.css";
import { Truck } from "lucide-react";
import Badge from "../../../common/Badge/Badge";
import Table from "../../../common/Table/Table";
import Button from "../../../common/Button/Button";
import Pagination from "../../../common/Pagination/Pagination";
import { PAGE_SIZE } from "../../../../config/constants";
import { orderStatus, orderDate } from "../../../../utils/orderFormat";
import { money } from "../../../../utils/formatters";

export default function OrderTable({ orders, page, onPage, onDetail }) {
  const rows = orders.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <Table
      className="order-table"
      emptyState={
        !rows.length && (
          <div className="table__empty-state">
            <Truck size={32} />
            <h3>No hay pedidos para mostrar</h3>
            <p>Probá con otros filtros o volvé a consultar más tarde.</p>
          </div>
        )
      }
      footer={
        <Pagination
          total={orders.length}
          page={page}
          onPage={onPage}
          label="pedidos"
        />
      }
    >
      <thead>
        <tr>
          <th>PEDIDO</th>
          <th>CLIENTE</th>
          <th>FECHA</th>
          <th>ARTÍCULOS</th>
          <th>ESTADO</th>
          <th>TOTAL</th>
          <th>ACCIONES</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((order) => (
          <tr key={order.id}>
            <td>
              <button
                className="table__item-link"
                onClick={() => onDetail(order)}
              >
                #{order.id}
              </button>
            </td>
            <td>{order.userName || "Sin cliente"}</td>
            <td>{orderDate(order.createdAt)}</td>
            <td>
              {(order.details || []).reduce(
                (sum, item) => sum + (item.quantity || 0),
                0
              )}
            </td>
            <td>
              <Badge variant={order.status === "PAID" ? "success" : "warning"}>
                {orderStatus(order.status)}
              </Badge>
            </td>
            <td className="table__amount">{money(order.total)}</td>
            <td>
              <Button variant="secondary" onClick={() => onDetail(order)}>
                Ver detalle
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
