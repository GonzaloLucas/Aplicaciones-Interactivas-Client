import "./Categories.css";
import { toast } from "sonner";
import { Plus } from "lucide-react";
import Alert from "../../../components/common/Alert/Alert";
import Loader from "../../../components/common/Loader/Loader";
import Button from "../../../components/common/Button/Button";
import SearchInput from "../../../components/common/SearchInput/SearchInput";
import useFetch from "../../../hooks/useFetch";
import useFilters from "../../../hooks/useFilters";
import useModal from "../../../hooks/useModal";
import RefreshButton from "../../../components/common/RefreshButton/RefreshButton";
import { getPageCount } from "../../../utils/pagination";
import { getCategories } from "../../../services/categoriesService";
import CategoryTable from "../../../components/admin/categories/CategoryTable/CategoryTable";
import CategoryForm from "../../../components/admin/categories/CategoryForm/CategoryForm";
import Modal from "../../../components/common/Modal/Modal";

export default function Categories() {
  const { filters, page, setPage, changeFilter } = useFilters({
    search: "",
  });
  const { search } = filters;
  const { isOpen, selected, isSaving, setIsSaving, open, close } = useModal();
  const { data, loading, error, reload } = useFetch(getCategories);

  const categories = data || [];
  const filtered = categories.filter((category) =>
    `${category.name} ${category.description || ""} ${category.id}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const currentPage = Math.min(page, getPageCount(filtered.length));

  function saved(message) {
    close();
    toast.success(message);
    reload();
  }

  return (
    <section className="admin-categories">
      <div className="admin-categories__page-heading">
        <div>
          <h1>Categorías</h1>
          <p>Organizá tu catálogo y gestioná sus categorías.</p>
        </div>
        <div className="admin-categories__heading-actions">
          <RefreshButton
            onClick={reload}
            loading={loading}
            label="Actualizar categorías"
          />
          <Button variant="primary" onClick={() => open()}>
            <Plus size={17} />
            Nueva categoría
          </Button>
        </div>
      </div>
      {error && (
        <Alert onRetry={reload} disabled={loading}>
          {error}
        </Alert>
      )}
      <section className="admin-categories__filters">
        <SearchInput
          placeholder="Buscar por nombre, ID o descripción…"
          value={search}
          onChange={(event) => changeFilter("search", event.target.value)}
        />
        <span className="admin-categories__filter-count">
          {filtered.length} categorías
        </span>
      </section>
      {loading ? (
        <Loader text="Cargando categorías…" />
      ) : (
        <CategoryTable
          categories={filtered}
          page={currentPage}
          onPage={setPage}
          onEdit={open}
        />
      )}
      {isOpen && (
        <Modal busy={isSaving} onClose={close}>
          <CategoryForm
            category={selected}
            onSaved={saved}
            onCancel={close}
            isSaving={isSaving}
            onSavingChange={setIsSaving}
          />
        </Modal>
      )}
    </section>
  );
}
