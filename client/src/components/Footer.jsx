import "./Footer.css";
import { FooterColumna } from "./FooterColumna";
import { FooterNewsletter } from "./FooterNewsletter";
import { FooterPagos } from "./FooterPagos";
import logo from "../assets/logobambu.png";
const columnaCatalogo = {
  titulo: "Catálogo",
  enlaces: [
    "Hogar y Decoración",
    "Cuidado Personal",
    "Cocina y Mesa",
    "Textiles de Bambú",
    "Ediciones Limitadas",
  ],
};

const columnaCompromiso = {
  titulo: "Compromiso",
  enlaces: [
    "Origen Forestal",
    "Huella de Carbono",
    "Certificación FSC",
    "Guía de Cuidado",
    "Políticas de Devolución",
  ],
};

export const Footer = () => {
  return (
    <footer className="Footer">
      <div className="Footer-superior">
        <section className="Footer-marca">
          <div className="Footer-marca-encabezado">
            <img className="Footer-logo" src={logo} alt="" />
            <span className="Footer-nombre">Bambú Market</span>
          </div>
          <p className="Footer-descripcion">
            Arquitectura botánica, diseño consciente y objetos de bambú
            regenerativo para el hogar cotidiano.
          </p>
          <span className="Footer-insignia">
            100% Bambú Renovable y Biodegradable
          </span>
        </section>

        <FooterColumna
          titulo={columnaCatalogo.titulo}
          enlaces={columnaCatalogo.enlaces}
        />
        <FooterColumna
          titulo={columnaCompromiso.titulo}
          enlaces={columnaCompromiso.enlaces}
        />
        <FooterNewsletter />
      </div>

      <FooterPagos />
    </footer>
  );
};
