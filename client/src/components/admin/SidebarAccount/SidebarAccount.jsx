import "./SidebarAccount.css";
import { useState } from "react";
import clsx from "clsx";
import { getUserName, getUserInitials } from "../../../utils/user";
import AccountMenu from "../../common/AccountMenu/AccountMenu";

export default function SidebarAccount({ user, onLogout }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="sidebar-account">
      <button
        type="button"
        className={clsx("sidebar-account__trigger", {
          "sidebar-account__trigger--open": open,
        })}
        onClick={() => setOpen(!open)}
      >
        <span className="sidebar-account__avatar">{getUserInitials(user)}</span>
        <span className="sidebar-account__identity">
          {getUserName(user)}
          <small>{user.role === "ADMIN" ? "Administrador" : "Comprador"}</small>
        </span>
        <span className="sidebar-account__chevron">⌃</span>
      </button>
      {open && (
        <AccountMenu
          user={user}
          placement="up"
          onClose={() => setOpen(false)}
          onLogout={onLogout}
        />
      )}
    </div>
  );
}
