import "./ProductTable.css";
import clsx from "clsx";
import { Leaf, Pencil, Trash2, Package } from "lucide-react";
import Button from "../../../common/Button/Button";
import Table from "../../../common/Table/Table";
import Pagination from "../../../common/Pagination/Pagination";
import { PAGE_SIZE } from "../../../../config/constants";
import { money, productImage } from "../../../../utils/formatters";

export default function ProductTable({
  products,
  page,
  onPage,
  onEdit,
  onDelete,
  selectedId,
}) {
  const rows = products.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <Table
      className="product-table"
      emptyState={
        !rows.length && (
          <div className="table__empty-state">
            <Package size={32} />
            <h3>No hay productos para mostrar</h3>
            <p>Agregá un producto o probá con otros filtros.</p>
          </div>
        )
      }
      footer={
        <Pagination
          total={products.length}
          page={page}
          onPage={onPage}
          label="productos"
        />
      }
    >
      <thead>
        <tr>
          <th>FOTO</th>
          <th>PRODUCTO & ID</th>
          <th>PRECIO REG.</th>
          <th>DESC.</th>
          <th>FINAL</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {rows.map((product) => (
          <tr
            key={product.id}
            className={clsx({
              "product-table__row--selected": selectedId === product.id,
            })}
          >
            <td>
              {productImage(product) ? (
                <img
                  className="product-table__photo"
                  src={productImage(product)}
                  alt={product.name}
                />
              ) : (
                <span className="product-table__photo-placeholder">
                  <Leaf size={20} />
                </span>
              )}
            </td>
            <td>
              <button
                className="table__item-link"
                onClick={() => onEdit(product)}
              >
                {product.name}
              </button>
              <small>ID: {product.id}</small>
            </td>
            <td
              className={clsx({
                "product-table__old-price": product.discountPercentage > 0,
              })}
            >
              {money(product.price)}
            </td>
            <td>
              <span
                className={clsx("product-table__discount", {
                  "product-table__discount--active":
                    product.discountPercentage > 0,
                })}
              >
                {product.discountPercentage || 0}%
              </span>
            </td>
            <td className="table__amount">
              {money(product.finalPrice ?? product.price)}
            </td>
            <td>
              <div className="table__actions">
                <Button variant="ghost" onClick={() => onEdit(product)}>
                  <Pencil size={16} />
                </Button>
                <Button
                  variant="ghost-danger"
                  title={`Eliminar ${product.name}`}
                  onClick={() => onDelete(product)}
                >
                  <Trash2 size={16} />
                </Button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
