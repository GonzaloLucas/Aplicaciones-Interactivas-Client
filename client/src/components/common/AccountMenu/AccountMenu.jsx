import "./AccountMenu.css";
import clsx from "clsx";
import { getUserName } from "../../../utils/user";

export default function AccountMenu({
  user,
  onClose,
  onLogout,
  placement = "down",
}) {
  return (
    <>
      <button
        className="account-menu__backdrop"
        type="button"
        onClick={onClose}
      />
      <div
        className={clsx("account-menu", {
          "account-menu--up": placement === "up",
        })}
      >
        <div className="account-menu__caption">
          <strong>{getUserName(user)}</strong>
          <small>{user.email}</small>
        </div>
        <button
          type="button"
          onClick={() => {
            onClose();
            onLogout();
          }}
        >
          Cerrar sesión
        </button>
      </div>
    </>
  );
}
