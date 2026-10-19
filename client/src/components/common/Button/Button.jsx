import "./Button.css";
import clsx from "clsx";

export default function Button({
  children,
  variant = "primary",
  type = "button",
  className,
  ...props
}) {
  return (
    <button
      type={type}
      className={clsx("button", `button--${variant}`, className)}
      {...props}
    >
      {children}
    </button>
  );
}
