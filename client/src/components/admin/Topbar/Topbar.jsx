import "./Topbar.css";
import { Link, useLocation } from "react-router-dom";
import { PanelLeft } from "lucide-react";
import Account from "../../common/Account/Account";
import { adminNavigation } from "../../../config/adminNavigation";

export default function Topbar({ user, onLogout, onToggleSidebar }) {
  const { pathname } = useLocation();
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
      <Account user={user} onLogout={onLogout} />
    </header>
  );
}
