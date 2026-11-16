import "./CategoryTable.css";
import { Pencil, Trash2, Leaf } from "lucide-react";
import Button from "../../../common/Button/Button";
import Table from "../../../common/Table/Table";
import Pagination from "../../../common/Pagination/Pagination";
import { PAGE_SIZE } from "../../../../config/constants";
import { base64ToImageSrc } from "../../../../utils/imagen";

export default function CategoryTable({
  categories,
  page,
  onPage,
  onEdit,
  onDelete,
}) {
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
          <th>IMAGEN</th>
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
              {category.imageBase64 ? (
                <img
                  className="category-table__thumb"
                  src={base64ToImageSrc(category.imageBase64)}
                  alt={category.name}
                />
              ) : (
                "—"
              )}
            </td>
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
              <div className="table__actions">
                <Button variant="ghost" onClick={() => onEdit(category)}>
                  <Pencil size={16} />
                </Button>
                <Button
                  variant="ghost-danger"
                  title={`Eliminar ${category.name}`}
                  onClick={() => onDelete(category)}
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
