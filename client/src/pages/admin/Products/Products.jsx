import "./Products.css";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "sonner";
import { Plus } from "lucide-react";
import Alert from "../../../components/common/Alert/Alert";
import Loader from "../../../components/common/Loader/Loader";
import Button from "../../../components/common/Button/Button";
import Select from "../../../components/common/Select/Select";
import SearchInput from "../../../components/common/SearchInput/SearchInput";
import useFilters from "../../../hooks/useFilters";
import useModal from "../../../hooks/useModal";
import RefreshButton from "../../../components/common/RefreshButton/RefreshButton";
import { getPageCount } from "../../../utils/pagination";
import {
  fetchProducts,
  fetchProductById,
  deleteProduct,
} from "../../../redux/productsSlice";
import { fetchCategories } from "../../../redux/categoriesSlice";
import ProductTable from "../../../components/admin/products/ProductTable/ProductTable";
import ProductForm from "../../../components/admin/products/ProductForm/ProductForm";
import DeleteConfirmation from "../../../components/common/DeleteConfirmation/DeleteConfirmation";
import Modal from "../../../components/common/Modal/Modal";

export default function Products() {
  const { items, loading, error } = useSelector((state) => state.products);
  const dispatch = useDispatch();
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);
  const { isOpen, selected, isSaving, setIsSaving, open, close } = useModal();
  const { filters, page, setPage, changeFilter } = useFilters({
    search: "",
    discount: "",
    sort: "",
  });
  const { search, discount, sort } = filters;
  const deletion = useModal();

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  function reload() {
    dispatch(fetchProducts());
  }

  const products = items || [];
  const {
    categories,
    loading: categoriesLoading,
    error: categoriesError,
  } = useSelector((state) => state.categories);

  function reloadCategories() {
    dispatch(fetchCategories());
  }

  function openProduct(product) {
    open(product);
  }

  const filtered = products.filter((product) => {
    const matchesSearch = `${product.name} ${product.id}`
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    const hasDiscount = product.discountPercentage > 0;
    const matchesDiscount =
      !discount || (discount === "with" ? hasDiscount : !hasDiscount);
    return matchesSearch && matchesDiscount;
  });

  if (sort) {
    filtered.sort((first, second) => {
      const firstPrice = Number(first.finalPrice ?? first.price);
      const secondPrice = Number(second.finalPrice ?? second.price);
      return sort === "price-asc"
        ? firstPrice - secondPrice
        : secondPrice - firstPrice;
    });
  }

  function edit(product) {
    if (isLoadingDetail) return;
    if (product.images) {
      openProduct(product);
      return;
    }
    setIsLoadingDetail(true);
    openProduct(product);
    dispatch(fetchProductById(product.id))
      .unwrap()
      .then((detail) => {
        open(detail);
      })
      .catch((error) => {
        toast.error(error.message);
        close();
      })
      .finally(() => setIsLoadingDetail(false));
  }

  function remove() {
    if (deletion.isSaving) return;
    deletion.setIsSaving(true);
    dispatch(deleteProduct(deletion.selected.id))
      .unwrap()
      .then(() => {
        deletion.close();
        toast.success("Producto eliminado correctamente.");
      })
      .catch((error) => toast.error(error.message))
      .finally(() => deletion.setIsSaving(false));
  }

  function saved(message, type = "success") {
    close();
    toast[type](message);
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
            onClick={() => openProduct()}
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
        <Select
          title="Filtrar por descuento"
          value={discount}
          onChange={(event) => changeFilter("discount", event.target.value)}
        >
          <option value="">Todos los descuentos</option>
          <option value="with">Con descuento</option>
          <option value="without">Sin descuento</option>
        </Select>
        <Select
          title="Ordenar por precio final"
          value={sort}
          onChange={(event) => changeFilter("sort", event.target.value)}
        >
          <option value="">Orden original</option>
          <option value="price-asc">Precio: menor a mayor</option>
          <option value="price-desc">Precio: mayor a menor</option>
        </Select>
        <span className="admin-products__filter-count">
          {filtered.length} productos
        </span>
      </section>
      {loading ? (
        <Loader text="Cargando inventario…" />
      ) : (
        <ProductTable
          products={filtered}
          page={Math.min(page, getPageCount(filtered.length))}
          onPage={setPage}
          onEdit={edit}
          onDelete={deletion.open}
          selectedId={selected?.id}
        />
      )}
      {deletion.isOpen && (
        <DeleteConfirmation
          title="Eliminar producto"
          name={deletion.selected.name}
          isDeleting={deletion.isSaving}
          onConfirm={remove}
          onCancel={deletion.close}
        />
      )}
      {isOpen && (
        <Modal busy={isSaving || isLoadingDetail} onClose={close}>
          {isLoadingDetail || categoriesLoading || categoriesError ? (
            <div className="admin-products__modal-status">
              <h2>{selected ? "Editar producto" : "Nuevo producto"}</h2>
              {isLoadingDetail || categoriesLoading ? (
                <Loader
                  text={
                    isLoadingDetail
                      ? "Cargando producto…"
                      : "Cargando categorías…"
                  }
                />
              ) : (
                <>
                  <p>
                    Necesitamos cargar las categorías para completar el
                    formulario.
                  </p>
                  <Alert onRetry={reloadCategories}>{categoriesError}</Alert>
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
