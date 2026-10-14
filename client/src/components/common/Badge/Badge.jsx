import "./Badge.css";
import clsx from "clsx";

export default function Badge({ children, variant = "neutral" }) {
  return <span className={clsx("badge", `badge--${variant}`)}>{children}</span>;
}
