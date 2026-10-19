import "./BotonLoginSignup.css";
import { useNavigate } from "react-router-dom";

export const BotonLoginSignup = () => {
  const navigate = useNavigate();
  const handleclick = () => {
    navigate("/login");
  };

  return (
    <div className="LoginSignup">
      <button className="LoginSignup-boton" onClick={handleclick}>
        Login/Sign Up
      </button>
    </div>
  );
};
