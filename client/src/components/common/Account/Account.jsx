import "./Account.css";
import { useState } from "react";
import clsx from "clsx";
import { getUserInitials } from "../../../utils/user";
import AccountMenu from "../AccountMenu/AccountMenu";

export default function Account({ user, onLogout }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="account">
      <button
        type="button"
        className={clsx("account__trigger", { "account__trigger--open": open })}
        onClick={() => setOpen(!open)}
      >
        <span className="account__avatar">{getUserInitials(user)}</span>
      </button>
      {open && (
        <AccountMenu
          user={user}
          onClose={() => setOpen(false)}
          onLogout={onLogout}
        />
      )}
    </div>
  );
}
