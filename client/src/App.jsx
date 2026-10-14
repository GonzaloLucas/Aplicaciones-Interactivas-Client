import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";
import useAuth from "./hooks/useAuth";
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
import { Footer } from "./components/Footer";
import { Navbar } from "./components/store/Navbar/Navbar";
import { ProductSearchView } from "./pages/ProductSearch/ProductSearchView";
import ShoppingCartView from "./views/ShoppingCartView";

export default function App() {
  const { user, authenticated, login, register, logout } = useAuth();

  return (
    <BrowserRouter>
      <Navbar user={user} onLogout={logout} />
      <Toaster position="top-right" duration={3000} richColors closeButton />
      <Routes>
        <Route
          path="/"
          element={<MainPageView user={user} onLogout={logout} />}
        />
        <Route path="/cart" element={<ShoppingCartView />} />
        <Route path="/product-detail/:id" element={<ProductDetailView />} />
        <Route
          path="/login"
          element={
            authenticated ? (
              <Navigate
                to={user.role === "ADMIN" ? "/admin" : "/"}
                replace
              />
            ) : (
              <Login onLogin={login} />
            )
          }
        />
        <Route
          path="/register"
          element={
            authenticated ? (
              <Navigate
                to={user.role === "ADMIN" ? "/admin" : "/"}
                replace
              />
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
        <Route path="/search" element={<ProductSearchView />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
