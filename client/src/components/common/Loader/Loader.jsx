import "./Loader.css";
import { LoaderCircle } from "lucide-react";

export default function Loader({ text = "Cargando…" }) {
  return (
    <div className="loader">
      <LoaderCircle className="loader__icon" size={24} />
      <p>{text}</p>
    </div>
  );
}
