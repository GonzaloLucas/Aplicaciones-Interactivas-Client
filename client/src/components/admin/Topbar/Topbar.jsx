import "./Topbar.css";
import clsx from "clsx";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { PanelLeft } from "lucide-react";
import { adminNavigation } from "../../../config/adminNavigation";

export default function Topbar({ user, onLogout, onToggleSidebar }) {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const title =
    adminNavigation.find((item) => item.path === pathname)?.title || "Resumen";

  return (
    <header className="topbar">
      <div className="topbar__navigation">
        <button className="topbar__sidebar-toggle" onClick={onToggleSidebar}>
          <PanelLeft size={18} />
        </button>
        <span className="topbar__divider" />
        <nav className="topbar__breadcrumb">
          <Link to="/admin">Administración</Link>
          <span>›</span>
          <span className="topbar__current-page">{title}</span>
        </nav>
      </div>
      <div
        className="topbar__account"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            setMenuOpen(false);
        }}
      >
        <button
          className={clsx("topbar__account-trigger", {
            "topbar__account-trigger--open": menuOpen,
          })}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="topbar__avatar">
            {user.email.slice(0, 2).toUpperCase()}
          </span>
        </button>
        {menuOpen && (
          <button
            className="topbar__account-backdrop"
            type="button"
            tabIndex={-1}
            onClick={() => setMenuOpen(false)}
          />
        )}
        {menuOpen && (
          <div className="topbar__account-options">
            <div className="topbar__account-caption">
              <strong>{user.email}</strong>
              <small>Administrador</small>
            </div>
            <button
              onClick={() => {
                setMenuOpen(false);
                onLogout();
              }}
            >
              Cerrar sesión
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
