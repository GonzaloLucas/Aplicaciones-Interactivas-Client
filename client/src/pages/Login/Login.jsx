import { useState } from "react";
import { toast } from "sonner";
import { Mail, LockKeyhole, ArrowRight } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/auth/AuthLayout/AuthLayout";
import AuthInput from "../../components/auth/AuthInput/AuthInput";
import Button from "../../components/common/Button/Button";
import FormField from "../../components/common/FormField/FormField";

function validate(form) {
  const errors = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = "Ingresá un correo válido.";
  if (!form.password) errors.password = "Ingresá tu contraseña.";
  return errors;
}

export default function Login({ onLogin }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
    setErrors((current) => ({ ...current, [event.target.name]: "" }));
  }

  async function submit(event) {
    event.preventDefault();
    if (isSubmitting) return;
    const fieldErrors = validate(form);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length) return;
    setIsSubmitting(true);
    try {
      const user = await onLogin(form.email.trim(), form.password);
      const requestedPath = location.state?.from;
      const destination =
        user.role === "ADMIN"
          ? typeof requestedPath === "string" &&
            /^\/admin(?:\/|$)/.test(requestedPath)
            ? requestedPath
            : "/admin"
          : "/";
      navigate(destination, { replace: true });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthLayout
      title="Bienvenido de nuevo"
      description="Accedé a tu cuenta para gestionar tus pedidos."
      footer={
        <>
          <Link to="/">Volver a la tienda</Link>
        </>
      }
    >
      <form onSubmit={submit} noValidate>
        <FormField label="Correo electrónico" error={errors.email}>
          <AuthInput
            icon={Mail}
            name="email"
            type="email"
            placeholder="ejemplo@correo.com"
            autoComplete="username"
            value={form.email}
            onChange={change}
            disabled={isSubmitting}
          />
        </FormField>
        <FormField label="Contraseña" error={errors.password}>
          <AuthInput
            icon={LockKeyhole}
            name="password"
            type="password"
            placeholder="••••••••••••"
            autoComplete="current-password"
            value={form.password}
            onChange={change}
            disabled={isSubmitting}
          />
        </FormField>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Ingresando…" : "Iniciar Sesión"}
          <ArrowRight size={17} />
        </Button>
      </form>
    </AuthLayout>
  );
}
