import { useState } from "react";
import "./FooterNewsletter.css";

export const FooterNewsletter = () => {
  const [correo, setCorreo] = useState("");

  // De momento no envía nada: solo evita que se recargue la página.
  const manejarEnvio = (e) => {
    e.preventDefault();
  };

  return (
    <section className="FooterNewsletter">
      <h3 className="FooterNewsletter-titulo">Boletín Botánico</h3>
      <p className="FooterNewsletter-texto">
        Suscríbete para recibir lanzamientos de temporada, guías de vida
        sostenible y beneficios privados.
      </p>

      <form className="FooterNewsletter-form" onSubmit={manejarEnvio}>
        <input
          className="FooterNewsletter-input"
          type="email"
          placeholder="tu@correo.com"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          aria-label="Correo electrónico"
        />
        <button className="FooterNewsletter-boton" type="submit">
          Unirse
        </button>
      </form>

      <small className="FooterNewsletter-nota">
        Cero spam. Desuscríbete cuando desees con un clic.
      </small>
    </section>
  );
};
