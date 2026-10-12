import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import useAuth from "./hooks/useAuth";
import AdminLayout from "./layouts/AdminLayout/AdminLayout";
import Home from "./pages/Home/Home";
import Dashboard from "./pages/admin/Dashboard/Dashboard";
import Products from "./pages/admin/Products/Products";
import Categories from "./pages/admin/Categories/Categories";
import Orders from "./pages/admin/Orders/Orders";

export default function App() {
  const { authenticated, logout } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/admin"
          element={
            !authenticated ? (
              <AdminLayout onLogout={logout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="productos" element={<Products />} />
          <Route path="categorias" element={<Categories />} />
          <Route path="pedidos" element={<Orders />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
