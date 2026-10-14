import "./Pagination.css";
import { PAGE_SIZE } from "../../../config/constants";

export default function Pagination({
  total,
  page,
  onPage,
  label,
  pageSize = PAGE_SIZE,
}) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const start = total ? (page - 1) * pageSize + 1 : 0;
  const end = Math.min(page * pageSize, total);

  return (
    <footer className="pagination">
      <span>
        {total ? `${start}–${end}` : "0"} de <b>{total}</b> {label}
      </span>
      <nav>
        <button disabled={page === 1} onClick={() => onPage(page - 1)}>
          Anterior
        </button>
        <span className="pagination__page-number">{page}</span>
        <button disabled={page >= pages} onClick={() => onPage(page + 1)}>
          Siguiente
        </button>
      </nav>
    </footer>
  );
}
