import "./CategoryTable.css";
import { Pencil, Leaf } from "lucide-react";
import Table from "../../../common/Table/Table";
import Pagination from "../../../common/Pagination/Pagination";
import { PAGE_SIZE } from "../../../../config/constants";

export default function CategoryTable({ categories, page, onPage, onEdit }) {
  const rows = categories.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <Table
      className="category-table"
      emptyState={
        !rows.length && (
          <div className="table__empty-state">
            <Leaf size={32} />
            <h3>No hay categorías para mostrar</h3>
            <p>Agregá una categoría o probá con otra búsqueda.</p>
          </div>
        )
      }
      footer={
        <Pagination
          total={categories.length}
          page={page}
          onPage={onPage}
          label="categorías"
        />
      }
    >
      <thead>
        <tr>
          <th>ID</th>
          <th>CATEGORÍA</th>
          <th>DESCRIPCIÓN</th>
          <th>ACCIONES</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((category) => (
          <tr key={category.id}>
            <td>#{category.id}</td>
            <td>
              <button
                className="table__item-link"
                onClick={() => onEdit(category)}
              >
                {category.name}
              </button>
            </td>
            <td className="category-table__description">
              {category.description || "Sin descripción"}
            </td>
            <td>
              <div className="category-table__actions">
                <button
                  className="table__icon-button"
                  onClick={() => onEdit(category)}
                >
                  <Pencil size={16} />
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
