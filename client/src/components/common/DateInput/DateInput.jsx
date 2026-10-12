import clsx from "clsx";
import Input from "../Input/Input";

export default function DateInput({ className, ...props }) {
  return (
    <Input className={clsx("date-input", className)} type="date" {...props} />
  );
}
