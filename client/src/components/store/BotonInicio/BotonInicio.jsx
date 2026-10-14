import "./BotonInicio.css";
import logo from "../../../assets/logobambu.png";

export const BotonInicio = () => {
  // const volverArriba = () => {
  //   window.scrollTo({ top: 0, behavior: "smooth" });
  // };
   return (
    <button type="button"
      className="store-home-button"
    >
      <img src={logo} alt="" />
    </button>
  );
};
