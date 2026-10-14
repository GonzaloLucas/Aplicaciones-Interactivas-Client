import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import { BotonInicio } from "../BotonInicio/BotonInicio";
import { BotonCategorias } from "../Categorias/Categorias";
import { BotonProductos } from "../BotonProductos/BotonProductos";
import { BarraBusqueda } from "../BarraBusqueda/BarraBusqueda";
import { BotonCarrito } from "../Carrito/BotonCarrito";
import { BotonLoginSignup } from "../Account/BotonLoginSignup";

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
      <BotonCarrito />

      {user ? (
        <div className="store-navbar__account">
          <span className="store-navbar__email" title={user.email}>
            {user.email}
          </span>
          <button
            type="button"
            className="store-navbar__logout"
            onClick={cerrarSesion}
          >
            Cerrar sesión
          </button>
        </div>
      ) : (
        <BotonLoginSignup />
      )}
    </header>
  );
};
