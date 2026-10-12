import "./AdminLayout.css";
import clsx from "clsx";
import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { Toaster } from "sonner";
import { MOBILE_MAX_WIDTH } from "../../config/constants";
import Sidebar from "../../components/admin/Sidebar/Sidebar";
import Topbar from "../../components/admin/Topbar/Topbar";

export default function AdminLayout({ onLogout }) {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(
    () => window.innerWidth > MOBILE_MAX_WIDTH
  );

  function logout() {
    onLogout();
    navigate("/", { replace: true });
  }

  function closeSidebar() {
    setSidebarOpen(false);
  }

  return (
    <div
      className={clsx("admin-layout", {
        "admin-layout--sidebar-hidden": !sidebarOpen,
      })}
    >
      <Toaster position="top-right" duration={3000} richColors closeButton />
      {sidebarOpen && (
        <div className="admin-layout__sidebar">
          <button
            type="button"
            className="admin-layout__sidebar-backdrop"
            onClick={closeSidebar}
          />
          <Sidebar onLogout={logout} onClose={closeSidebar} />
        </div>
      )}
      <div className="admin-layout__main">
        <Topbar
          onLogout={logout}
          onToggleSidebar={() => setSidebarOpen((open) => !open)}
        />
        <main>
          <Outlet />
        </main>
        <footer className="admin-layout__footer">
          Bambú Market <span>Diseñado para un futuro más natural.</span>
        </footer>
      </div>
    </div>
  );
}
