import "./Sidebar.css";
import clsx from "clsx";
import { NavLink } from "react-router-dom";
import { Store } from "lucide-react";
import SidebarAccount from "../SidebarAccount/SidebarAccount";
import { adminNavigation } from "../../../config/adminNavigation";
import logoBambu from "../../../assets/logobambu.png";

export default function Sidebar({ user, onLogout, onClose, onNavigate }) {
  return (
    <aside className="sidebar">
      {onClose && (
        <button className="sidebar__close" onClick={onClose}>
          ×
        </button>
      )}
      <NavLink to="/admin" className="sidebar__brand" onClick={onNavigate}>
        <img src={logoBambu} alt="logoBambu" />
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
            onClick={onNavigate}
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
        onClick={onNavigate}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Store size={20} />
        <span>Ver tienda</span>
      </a>
      <div className="sidebar__bottom">
        <SidebarAccount user={user} onLogout={onLogout} />
      </div>
    </aside>
  );
}
