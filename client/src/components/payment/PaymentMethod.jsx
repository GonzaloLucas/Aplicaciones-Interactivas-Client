import "./PaymentMethod.css";
import clsx from "clsx";
import { Check } from "lucide-react";

export default function PaymentMethod({
  method,
  description,
  icon: Icon,
  selected,
  onClick,
}) {
  return (
    <button
      type="button"
      className={clsx("payment-method", {
        "payment-method--selected": selected,
      })}
      onClick={onClick}
    >
      <Icon size={22} />
      <span className="payment-method__text">
        <strong>{method}</strong>
        <small>{description}</small>
      </span>
      <span className="payment-method__indicator">
        {selected && <Check size={12} />}
      </span>
    </button>
  );
}
