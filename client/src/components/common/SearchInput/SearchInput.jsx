import "./SearchInput.css";
import { Search } from "lucide-react";
import clsx from "clsx";
import Input from "../Input/Input";

export default function SearchInput({ className, ...props }) {
  return (
    <div className={clsx("search-input", className)}>
      <Search size={18} />
      <Input className="search-input__control" type="search" {...props} />
    </div>
  );
}
