import "./Orders.css";
import Alert from "../../../components/common/Alert/Alert";
import Loader from "../../../components/common/Loader/Loader";
import DateInput from "../../../components/common/DateInput/DateInput";
import SearchInput from "../../../components/common/SearchInput/SearchInput";
import Select from "../../../components/common/Select/Select";
import useFilters from "../../../hooks/useFilters";
import useModal from "../../../hooks/useModal";
import RefreshButton from "../../../components/common/RefreshButton/RefreshButton";
import { getPageCount } from "../../../utils/pagination";
import OrderTable from "../../../components/admin/orders/OrderTable/OrderTable";
import OrderDetail from "../../../components/admin/orders/OrderDetail/OrderDetail";
import Modal from "../../../components/common/Modal/Modal";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders } from "../../../redux/ordersSlice";

export default function Orders() {
  const { filters, page, setPage, changeFilter } = useFilters({
    search: "",
    status: "",
    date: "",
  });
  const { search, status, date } = filters;
  const { isOpen, selected, open, close } = useModal();
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.orders);

  const reload = () => dispatch(fetchOrders());

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  const orders = error ? [] : items;

  const filtered = orders.filter(
    (order) =>
      `${order.id} ${order.userName || ""}`
        .toLowerCase()
        .includes(search.toLowerCase()) &&
      (!status || order.status === status) &&
      (!date || order.createdAt?.slice(0, 10) === date)
  );

  const currentPage = Math.min(page, getPageCount(filtered.length));

  return (
    <section className="admin-orders">
      <div className="admin-orders__page-heading">
        <div>
          <h1>Pedidos</h1>
          <p>Consultá los pedidos, sus artículos y el estado de pago.</p>
        </div>
        <div className="admin-orders__heading-actions">
          <RefreshButton
            onClick={reload}
            loading={loading}
            label="Actualizar pedidos"
          />
        </div>
      </div>
      {error && (
        <Alert onRetry={reload} disabled={loading}>
          {error}
        </Alert>
      )}
      <section className="admin-orders__filters">
        <SearchInput
          placeholder="Buscar por número de pedido o cliente…"
          value={search}
          onChange={(event) => changeFilter("search", event.target.value)}
        />
        <Select
          value={status}
          onChange={(event) => changeFilter("status", event.target.value)}
        >
          <option value="">Todos los estados</option>
          <option value="PAID">Pagado</option>
          <option value="PENDING_PAYMENT">Pendiente de pago</option>
        </Select>
        <DateInput
          value={date}
          onChange={(event) => changeFilter("date", event.target.value)}
        />
        <span className="admin-orders__filter-count">
          {filtered.length} pedidos
        </span>
      </section>
      {loading ? (
        <Loader text="Cargando pedidos…" />
      ) : (
        <OrderTable
          orders={filtered}
          page={currentPage}
          onPage={setPage}
          onDetail={open}
        />
      )}
      {isOpen && selected && !error && (
        <Modal onClose={close}>
          <OrderDetail order={selected} onClose={close} />
        </Modal>
      )}
    </section>
  );
}
