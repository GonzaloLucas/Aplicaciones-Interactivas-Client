import "./Textarea.css";
import clsx from "clsx";

export default function Textarea({ className, ...props }) {
  return <textarea className={clsx("textarea", className)} {...props} />;
}
