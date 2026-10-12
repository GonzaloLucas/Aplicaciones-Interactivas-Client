import "./Products.css";
import { useState } from "react";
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
import { getProducts, getProduct } from "../../../services/productsService";
import { getCategories } from "../../../services/categoriesService";
import ProductTable from "../../../components/admin/products/ProductTable/ProductTable";
import ProductForm from "../../../components/admin/products/ProductForm/ProductForm";
import Modal from "../../../components/common/Modal/Modal";

export default function Products() {
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);
  const { isOpen, selected, isSaving, setIsSaving, open, close } = useModal();
  const { filters, page, setPage, changeFilter } = useFilters({
    search: "",
  });
  const { search } = filters;
  const { data, loading, error, reload } = useFetch(getProducts);

  const products = data || [];
  const {
    data: categories,
    loading: categoriesLoading,
    error: categoriesError,
    reload: reloadCategories,
  } = useFetch(isOpen ? getCategories : null);

  const filtered = products.filter((product) =>
    `${product.name} ${product.id}`.toLowerCase().includes(search.toLowerCase())
  );

  async function edit(product) {
    if (isLoadingDetail) return;
    setIsLoadingDetail(true);
    try {
      const detail = await getProduct(product.id);
      open(detail);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoadingDetail(false);
    }
  }

  function saved(message, type = "success") {
    close();
    toast[type](message);
    reload();
  }

  return (
    <section className="admin-products">
      <div className="admin-products__page-heading">
        <div>
          <h1>Productos</h1>
          <p>Gestioná tu catálogo. Cultivá un comercio más consciente.</p>
        </div>
        <div className="admin-products__heading-actions">
          <RefreshButton
            onClick={reload}
            loading={loading}
            disabled={isLoadingDetail}
            label="Actualizar productos"
          />
          <Button
            variant="primary"
            disabled={isLoadingDetail}
            onClick={() => open()}
          >
            <Plus size={17} />
            Nuevo producto
          </Button>
        </div>
      </div>
      {error && (
        <Alert onRetry={reload} disabled={loading || isLoadingDetail}>
          {error}
        </Alert>
      )}
      <section className="admin-products__filters">
        <SearchInput
          placeholder="Buscar por nombre o ID…"
          value={search}
          onChange={(event) => changeFilter("search", event.target.value)}
        />
        <span className="admin-products__filter-count">
          {filtered.length} productos
        </span>
      </section>
      {loading || isLoadingDetail ? (
        <Loader
          text={isLoadingDetail ? "Cargando producto…" : "Cargando inventario…"}
        />
      ) : (
        <ProductTable
          products={filtered}
          page={Math.min(page, getPageCount(filtered.length))}
          onPage={setPage}
          onEdit={edit}
          selectedId={selected?.id}
        />
      )}
      {isOpen && (
        <Modal busy={isSaving} onClose={close}>
          {categoriesLoading || categoriesError ? (
            <div className="admin-products__modal-status">
              <h2>{selected ? "Editar producto" : "Nuevo producto"}</h2>
              {categoriesLoading ? (
                <Loader text="Cargando categorías…" />
              ) : (
                <>
                  <p>Necesitamos cargar las categorías para completar el formulario.</p>
                  <Alert onRetry={reloadCategories}>
                    {categoriesError}
                  </Alert>
                </>
              )}
            </div>
          ) : (
              <ProductForm
                key={selected?.id || "new"}
                product={selected}
                categories={categories || []}
                onSaved={saved}
                onCancel={close}
                isSaving={isSaving}
                onSavingChange={setIsSaving}
              />
          )}
        </Modal>
      )}
    </section>
  );
}
