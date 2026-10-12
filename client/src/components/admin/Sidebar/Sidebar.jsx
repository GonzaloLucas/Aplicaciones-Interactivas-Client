import "./Sidebar.css";
import clsx from "clsx";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Store } from "lucide-react";
import { adminNavigation } from "../../../config/adminNavigation";

export default function Sidebar({ onLogout, onClose }) {
  const [accountOpen, setAccountOpen] = useState(false);

  return (
    <aside className="sidebar">
      {onClose && (
        <button className="sidebar__close" onClick={onClose}>
          ×
        </button>
      )}
      <NavLink to="/admin" className="sidebar__brand">
        <span>
          Bambú <b>Market</b>
        </span>
      </NavLink>
      <div className="sidebar__nav-caption">ADMINISTRACIÓN</div>
      <nav>
        {adminNavigation.map(({ path, title, icon: ItemIcon }) => (
          <NavLink
            key={path}
            to={path}
            end
            className={({ isActive }) =>
              clsx("sidebar__link", { "sidebar__link--active": isActive })
            }
          >
            <ItemIcon size={20} />
            {title}
          </NavLink>
        ))}
      </nav>
      <a
        className="sidebar__store-link"
        href="/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Store size={20} />
        <span>Ver tienda</span>
      </a>
      <div
        className="sidebar__bottom"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            setAccountOpen(false);
        }}
      >
        <button
          className={clsx("sidebar__profile", {
            "sidebar__profile--open": accountOpen,
          })}
          type="button"
          onClick={() => setAccountOpen(!accountOpen)}
        >
          <span className="sidebar__avatar">BM</span>
          <span>
            Gestor Bambú
            <small>Administrador</small>
          </span>
          <span className="sidebar__profile-chevron">⌃</span>
        </button>
        {accountOpen && (
          <button
            className="sidebar__account-backdrop"
            type="button"
            tabIndex={-1}
            onClick={() => setAccountOpen(false)}
          />
        )}
        {accountOpen && (
          <div className="sidebar__account-options">
            <div className="sidebar__account-caption">
              <strong>Gestor Bambú</strong>
              <small>Administrador</small>
            </div>
            <button
              onClick={() => {
                setAccountOpen(false);
                onLogout();
              }}
            >
              Cerrar sesión
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
