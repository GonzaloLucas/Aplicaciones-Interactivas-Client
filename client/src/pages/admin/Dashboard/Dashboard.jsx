import "./Dashboard.css";
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import Alert from "../../../components/common/Alert/Alert";
import Loader from "../../../components/common/Loader/Loader";
import { fetchProducts } from "../../../redux/productsSlice";
import { fetchCategories } from "../../../redux/categoriesSlice";
import { fetchOrders } from "../../../redux/ordersSlice";
import Stats from "../../../components/admin/Stats/Stats";
import { adminNavigation } from "../../../config/adminNavigation";

export default function Dashboard() {
  const {
    items: productsData,
    loading: productsLoading,
    error: productsError,
  } = useSelector((state) => state.products);
  const {
    items: orders,
    loading: ordersLoading,
    error: ordersError,
  } = useSelector((state) => state.orders);
  const {
    categories: categoriesData,
    loading: categoriesLoading,
    error: categoriesError,
  } = useSelector((state) => state.categories);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchOrders());
    dispatch(fetchCategories());
  }, [dispatch]);

  const loading = productsLoading || ordersLoading || categoriesLoading;
  const error = productsError || ordersError || categoriesError;

  function reload() {
    dispatch(fetchProducts());
    dispatch(fetchOrders());
    dispatch(fetchCategories());
  }
  const products = productsData || [];
  const categories = categoriesData || [];
  const sales = orders
    ? orders
        .filter((order) => order.status === "PAID")
        .reduce((sum, order) => sum + Number(order.total || 0), 0)
    : null;

  return (
    <section className="admin-summary">
      <h1>Resumen</h1>
      <p className="admin-summary__muted">
        Una mirada general al estado de tu negocio.
      </p>
      {error && (
        <Alert onRetry={reload} disabled={loading}>
          {error}
        </Alert>
      )}
      {loading ? (
        <Loader text="Cargando resumen…" />
      ) : (
        !error && (
          <Stats products={products} categories={categories} sales={sales} />
        )
      )}
      <section className="admin-summary__links">
        {adminNavigation
          .filter((item) => item.description)
          .map(({ path, title, description, linkText }) => (
            <Link key={path} className="admin-summary__link" to={path}>
              <h2>{title}</h2>
              <p>{description}</p>
              <span>{linkText} →</span>
            </Link>
          ))}
      </section>
    </section>
  );
}
