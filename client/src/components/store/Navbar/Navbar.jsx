import "./Navbar.css";
import { Link } from "react-router-dom";
import Button from "../../common/Button/Button";
import { BotonInicio } from "../BotonInicio/BotonInicio";
import { BotonCategorias } from "../Categorias/Categorias";
import { BotonProductos } from "../BotonProductos/BotonProductos";
import { BotonFiltros } from "../BotonFiltros/BotonFiltros";
import { BarraBusqueda } from "../BarraBusqueda/BarraBusqueda";

export const Navbar = ({ user, onLogout }) => {
  return (
    <header className="store-navbar">
      <Link to="/">
        <BotonInicio />
      </Link>
      <span className="store-navbar__navbar-titulo" Link>
        Bambú Market
      </span>
      <BotonCategorias />
      <BotonProductos />
      <BotonFiltros />
      <BarraBusqueda />
      <div className="store-navbar__account">
        {user ? (
          <>
            <span className="store-navbar__email">{user.email}</span>
            {user.role === "ADMIN" && (
              <Link to="/admin">Panel de administración</Link>
            )}
            <Button variant="secondary" onClick={onLogout}>
              Cerrar sesión
            </Button>
          </>
        ) : (
          <>
            <Link to="/login">Iniciar sesión</Link>
            <Link to="/register">Crear cuenta</Link>
          </>
        )}
      </div>
    </header>
  );
};
