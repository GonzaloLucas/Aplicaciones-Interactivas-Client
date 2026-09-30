import "./BotonInicio.css";
import logo from "../assets/logobambu.png";

export const BotonInicio = () => {
  const volverArriba = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      className="BotonInicio"
      onClick={volverArriba}
      aria-label="Volver al inicio de la página"
    >
      <img src={logo} alt="" />
    </button>
  );
};