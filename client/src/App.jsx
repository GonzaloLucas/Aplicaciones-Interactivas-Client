import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";
import useAuth from "./hooks/useAuth";
import StoreLayout from "./layouts/StoreLayout/StoreLayout";
import AdminLayout from "./layouts/AdminLayout/AdminLayout";
import Dashboard from "./pages/admin/Dashboard/Dashboard";
import Products from "./pages/admin/Products/Products";
import Categories from "./pages/admin/Categories/Categories";
import Orders from "./pages/admin/Orders/Orders";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import ProtectedRoute from "./components/auth/ProtectedRoute/ProtectedRoute";
import ProductDetailView from "./pages/ProductDetail/ProductDetailView";
import { MainPageView } from "./pages/Home/Home";
import { ProductSearchView } from "./pages/ProductSearch/ProductSearchView";
import MyOrders from "./pages/MyOrders/MyOrders";
import ShoppingCartView from "./views/ShoppingCartView";

export default function App() {
  const { user, authenticated, login, register, logout } = useAuth();

  return (
    <BrowserRouter>
      <Toaster position="top-right" duration={3000} richColors closeButton />
      <Routes>
        <Route element={<StoreLayout user={user} onLogout={logout} />}>
          <Route
            path="/"
            element={<MainPageView user={user} onLogout={logout} />}
          />
          <Route path="/product-detail/:id" element={<ProductDetailView />} />
          <Route
            path="/mis-ordenes"
            element={
              authenticated ? <MyOrders /> : <Navigate to="/login" replace />
            }
          />
          <Route path="/cart" element={<ShoppingCartView />} />
          <Route path="/search" element={<ProductSearchView />} />
        </Route>
        <Route
          path="/login"
          element={
            authenticated ? (
              <Navigate to={user.role === "ADMIN" ? "/admin" : "/"} replace />
            ) : (
              <Login onLogin={login} />
            )
          }
        />
        <Route
          path="/register"
          element={
            authenticated ? (
              <Navigate to={user.role === "ADMIN" ? "/admin" : "/"} replace />
            ) : (
              <Register onRegister={register} />
            )
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute user={user}>
              <AdminLayout user={user} onLogout={logout} />
            </ProtectedRoute>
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
