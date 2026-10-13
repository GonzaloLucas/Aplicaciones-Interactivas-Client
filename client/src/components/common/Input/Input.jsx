import "./Input.css";
import clsx from "clsx";

export default function Input({ className, ...props }) {
  return <input className={clsx("input", className)} {...props} />;
}
