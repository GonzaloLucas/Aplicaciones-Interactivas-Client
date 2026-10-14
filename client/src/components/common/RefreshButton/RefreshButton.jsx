import "./RefreshButton.css";
import { RefreshCw } from "lucide-react";
import clsx from "clsx";

export default function RefreshButton({
  onClick,
  loading = false,
  disabled = false,
  label = "Actualizar",
}) {
  const description = loading ? `${label}: cargando` : label;

  return (
    <button
      type="button"
      className={clsx("refresh-button", { "refresh-button--loading": loading })}
      onClick={onClick}
      disabled={loading || disabled}
      title={description}
    >
      <RefreshCw size={20} />
    </button>
  );
}
