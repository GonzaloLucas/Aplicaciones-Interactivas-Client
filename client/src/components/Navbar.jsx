import "./Navbar.css"
import { BotonInicio } from "./BotonInicio"
import { BotonCategorias } from "./Categorias"
import { BotonProductos } from "./BotonProductos"
import { BotonFiltros } from "./BotonFiltros"
import { BarraBusqueda } from "./BarraBusqueda"
import { BotonCarrito } from "./BotonCarrito"
import { BotonLoginSignup } from "./BotonLoginSignup"

export const Navbar = ()=>{
    return(
        <>
        <header className="Navbar">
            <BotonInicio />
            <span className="Navbar-titulo">Bambú Market</span>
            <BotonCategorias />
            <BotonProductos />
            <BotonFiltros />
            <BarraBusqueda />
            <BotonCarrito />
            <BotonLoginSignup />
        </header>
        </>
    )
}