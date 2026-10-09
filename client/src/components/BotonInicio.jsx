import { useIrAlInicio } from "../utils/navegacion";
import "./BotonInicio.css";
import logo from "../assets/logobambu.png";

export const BotonInicio = () => {
  const irAlInicio = useIrAlInicio();

  return (
    <button
      className="BotonInicio"
      onClick={irAlInicio}
      aria-label="Ir a la página principal"
    >
      <img src={logo} alt="" />
    </button>
  );
};
