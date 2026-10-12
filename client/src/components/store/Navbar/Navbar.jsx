import "./Navbar.css";
import { BotonInicio } from "../BotonInicio/BotonInicio";
import { BotonCategorias } from "../Categorias/Categorias";
import { BotonProductos } from "../BotonProductos/BotonProductos";
import { BotonFiltros } from "../BotonFiltros/BotonFiltros";
import { BarraBusqueda } from "../BarraBusqueda/BarraBusqueda";

export const Navbar = () => {
  return (
    <header className="store-navbar">
      <BotonInicio />
      <span className="store-navbar__navbar-titulo">Bambú Market</span>
      <BotonCategorias />
      <BotonProductos />
      <BotonFiltros />
      <BarraBusqueda />
    </header>
  );
};
