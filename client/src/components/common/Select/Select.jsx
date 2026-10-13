import "./Select.css";
import { ChevronDown } from "lucide-react";
import clsx from "clsx";

export default function Select({ children, className, ...props }) {
  return (
    <div className={clsx("select", className)}>
      <select className="select__control" {...props}>
        {children}
      </select>
      <ChevronDown className="select__arrow" size={18} />
    </div>
  );
}
