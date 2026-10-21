import "./AdminLayout.css";
import clsx from "clsx";
import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { MOBILE_MAX_WIDTH } from "../../config/constants";
import Sidebar from "../../components/admin/Sidebar/Sidebar";
import Topbar from "../../components/admin/Topbar/Topbar";

export default function AdminLayout({ user, onLogout }) {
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

  function handleSidebarNavigation() {
    if (window.innerWidth <= MOBILE_MAX_WIDTH) closeSidebar();
  }

  return (
    <div
      className={clsx("admin-layout", {
        "admin-layout--sidebar-hidden": !sidebarOpen,
      })}
    >
      {sidebarOpen && (
        <div className="admin-layout__sidebar">
          <button
            type="button"
            className="admin-layout__sidebar-backdrop"
            onClick={closeSidebar}
          />
          <Sidebar
            user={user}
            onLogout={logout}
            onClose={closeSidebar}
            onNavigate={handleSidebarNavigation}
          />
        </div>
      )}
      <div className="admin-layout__main">
        <Topbar
          user={user}
          onLogout={logout}
          onToggleSidebar={() => setSidebarOpen((open) => !open)}
        />
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
