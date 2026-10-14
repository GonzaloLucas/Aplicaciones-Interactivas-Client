import "./BotonLoginSignup.css";
import { useState, useRef, useEffect } from "react";
export const BotonLoginSignup = () => {
  const [abierto, setAbierto] = useState(false);
  const contenedorRef = useRef(null);

  return (
    <div className="LoginSignup" ref={contenedorRef}>
      <button
        className="LoginSignup-boton"
        onClick={() => setAbierto(!abierto)}
        aria-expanded={abierto}
        aria-haspopup="true"
      >
        Login/Sign Up
      </button>

      {abierto && <div></div>}
    </div>
  );
};
