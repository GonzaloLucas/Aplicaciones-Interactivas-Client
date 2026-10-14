import "./FooterColumna.css";
// Componente "dumb": recibe un título y una lista de textos.
export const FooterColumna = ({ titulo, enlaces }) => {
  return (
    <nav className="FooterColumna" aria-label={titulo}>
      <h3 className="FooterColumna-titulo">{titulo}</h3>
      <ul className="FooterColumna-lista">
        {enlaces.map((texto) => (
          <li key={texto}>
            {/* De momento sin destino. Más adelante pueden ser <Link to="..."> */}
            <a
              className="FooterColumna-enlace"
              href="#"
              onClick={(e) => e.preventDefault()}
            >
              {texto}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};
