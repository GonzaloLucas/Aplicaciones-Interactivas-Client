import "./Categories.css";

import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";

import {
  fetchCategories,
  deleteCategory
} from "../../../redux/categoriesSlice";

import { toast } from "sonner";
import { Plus } from "lucide-react";

import Alert from "../../../components/common/Alert/Alert";
import Loader from "../../../components/common/Loader/Loader";
import Button from "../../../components/common/Button/Button";
import SearchInput from "../../../components/common/SearchInput/SearchInput";

import useFilters from "../../../hooks/useFilters";
import useModal from "../../../hooks/useModal";

import RefreshButton from "../../../components/common/RefreshButton/RefreshButton";
import { getPageCount } from "../../../utils/pagination";

import CategoryTable from "../../../components/admin/categories/CategoryTable/CategoryTable";
import CategoryForm from "../../../components/admin/categories/CategoryForm/CategoryForm";
import DeleteConfirmation from "../../../components/common/DeleteConfirmation/DeleteConfirmation";
import Modal from "../../../components/common/Modal/Modal";

export default function Categories() {

  const dispatch = useDispatch();

  const categories = useSelector(
    (state) => state.categories.categories
  );

  const loading = useSelector(
    (state) => state.categories.loading
  );

  const error = useSelector(
    (state) => state.categories.error
  );

  const { filters, page, setPage, changeFilter } = useFilters({
    search: "",
  });

  const { search } = filters;

  const filtered = categories.filter((category) =>
    `${category.name} ${category.description || ""} ${category.id}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const currentPage = Math.min(page, getPageCount(filtered.length));

  const { isOpen, selected, isSaving, setIsSaving, open, close } = useModal();

  const deletion = useModal();

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  function reload() {
    dispatch(fetchCategories());
  }


  function remove() {

  if (deletion.isSaving) return;

  deletion.setIsSaving(true);

  dispatch(deleteCategory(deletion.selected.id))
    .unwrap()
    .then(() => {
      deletion.close();
      toast.success("Categoría eliminada correctamente.");
    })
    .catch((error) => {
      toast.error(error.message);
    })
    .finally(() => {
      deletion.setIsSaving(false);
    });
  }


  function saved(message) {
    close();
    toast.success(message);
  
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
          onDelete={deletion.open}
        />
      )}
      {deletion.isOpen && (
        <DeleteConfirmation
          title="Eliminar categoría"
          name={deletion.selected.name}
          description="Si tiene productos asociados, primero deberás reasignarlos o eliminarlos."
          isDeleting={deletion.isSaving}
          onConfirm={remove}
          onCancel={deletion.close}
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
