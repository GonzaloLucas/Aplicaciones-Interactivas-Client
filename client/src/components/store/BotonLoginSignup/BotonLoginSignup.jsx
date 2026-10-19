import "./BotonLoginSignup.css";
import { useNavigate, useLocation } from "react-router-dom";

export const BotonLoginSignup = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const handleclick = () => {
    navigate("/login", { state: { from: location } });
  };

  return (
    <div className="LoginSignup">
      <button className="LoginSignup-boton" onClick={handleclick}>
        Login/Sign Up
      </button>
    </div>
  );
};
