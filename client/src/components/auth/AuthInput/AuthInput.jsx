import "./AuthInput.css";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import Input from "../../common/Input/Input";

export default function AuthInput({
  icon: Icon,
  type = "text",
  disabled,
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  return (
    <div className="auth-input">
      <Icon className="auth-input__icon" size={19} />
      <Input
        type={isPassword && showPassword ? "text" : type}
        disabled={disabled}
        {...props}
      />
      {isPassword && (
        <button
          className="auth-input__toggle"
          type="button"
          title={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
          disabled={disabled}
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
        </button>
      )}
    </div>
  );
}
