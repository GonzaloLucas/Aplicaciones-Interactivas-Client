import "./commitment-banner-mainpage.css";
// Contenido por defecto (el de la imagen). Se puede cambiar pasando props:
//   <CommitmentBannerMainpage etiqueta="..." titulo="..." estadisticas={[{ valor, descripcion }]} />
const ETIQUETA_POR_DEFECTO = "Compromiso con la regeneración";
const TITULO_POR_DEFECTO =
  "Una alternativa viva para desplazar los plásticos descartables";
const ESTADISTICAS_POR_DEFECTO = [
  { valor: "+50k", descripcion: "Árboles Preservados" },
  { valor: "0%", descripcion: "Plásticos Tóxicos" },
  { valor: "100%", descripcion: "Diseño Nacional" },
];

export const CommitmentBannerMainpage = ({
  etiqueta = ETIQUETA_POR_DEFECTO,
  titulo = TITULO_POR_DEFECTO,
  estadisticas = ESTADISTICAS_POR_DEFECTO,
}) => {
  return (
    <section className="commitment-banner-mainpage">
      <div className="commitment-banner-mainpage-texto">
        <p className="commitment-banner-mainpage-etiqueta">{etiqueta}</p>
        <h2 className="commitment-banner-mainpage-titulo">{titulo}</h2>
      </div>

      <ul className="commitment-banner-mainpage-estadisticas">
        {estadisticas.map(({ valor, descripcion }) => (
          <li
            key={descripcion}
            className="commitment-banner-mainpage-estadistica"
          >
            <span className="commitment-banner-mainpage-valor">{valor}</span>
            <span className="commitment-banner-mainpage-descripcion">
              {descripcion}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};
