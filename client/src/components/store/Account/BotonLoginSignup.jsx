import "./BotonLoginSignup.css";
import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
export const BotonLoginSignup = () => {
  const [abierto, setAbierto] = useState(false);
  const contenedorRef = useRef(null);
  const navigate = useNavigate()
  const handleclick = () => {navigate("/register")}

  return (
    <div className="LoginSignup" ref={contenedorRef}>
      <button
        className="LoginSignup-boton"
        onClick={handleclick}
      >
        Login/Sign Up
      </button>
    </div>
  );
};