import "./Alert.css";
import clsx from "clsx";

export default function Alert({
  children,
  variant = "error",
  onRetry,
  disabled,
}) {
  return (
    <div className={clsx("alert", `alert--${variant}`)}>
      <span>{children}</span>
      {onRetry && (
        <button type="button" onClick={onRetry} disabled={disabled}>
          Reintentar
        </button>
      )}
    </div>
  );
}
