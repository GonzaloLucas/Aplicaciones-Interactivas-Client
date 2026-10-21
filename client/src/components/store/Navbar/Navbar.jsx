import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import { BotonInicio } from "../BotonInicio/BotonInicio";
import { BotonCategorias } from "../Categorias/Categorias";
import { BotonProductos } from "../BotonProductos/BotonProductos";
import { BarraBusqueda } from "../BarraBusqueda/BarraBusqueda";
import { BotonCarrito } from "../Carrito/BotonCarrito";
import Account from "../../common/Account/Account";
import { BotonLoginSignup } from "../BotonLoginSignup/BotonLoginSignup";

export const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const cerrarSesion = () => {
    onLogout();
    navigate("/", { replace: true });
  };

  return (
    <header className="store-navbar">
      <Link to="/">
        <BotonInicio />
      </Link>
      <span className="store-navbar__navbar-titulo">Bambú Market</span>
      <BotonCategorias />
      <BotonProductos />
      <BarraBusqueda />
      <div className="store-navbar__actions">
        <BotonCarrito />
        {user && (
          <Link to="/mis-ordenes" className="store-navbar__account-link">
            Mis órdenes
          </Link>
        )}
        {user?.role === "ADMIN" && (
          <Link to="/admin" className="store-navbar__account-link">
            Administración
          </Link>
        )}
        {user ? (
          <Account user={user} onLogout={cerrarSesion} />
        ) : (
          <BotonLoginSignup />
        )}
      </div>
    </header>
  );
};
