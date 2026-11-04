import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { Mail, LockKeyhole, ArrowRight } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import AuthLayout from "../../components/auth/AuthLayout/AuthLayout";
import AuthInput from "../../components/auth/AuthInput/AuthInput";
import Button from "../../components/common/Button/Button";
import FormField from "../../components/common/FormField/FormField";
import { login, fetchUser } from "../../redux/authSlice";

function validate(form) {
  const errors = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = "Ingresá un correo válido.";
  if (!form.password) errors.password = "Ingresá tu contraseña.";
  return errors;
}

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const loading = useSelector((state) => state.auth.loading);
  const dispatch = useDispatch();
  const location = useLocation();
  const from = location.state?.from;

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
    setErrors((current) => ({ ...current, [event.target.name]: "" }));
  }

  function submit(event) {
    event.preventDefault();
    if (loading) return;
    const fieldErrors = validate(form);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length) return;
    dispatch(login({ email: form.email.trim(), password: form.password }))
      .unwrap()
      .then((token) => dispatch(fetchUser(token)).unwrap())
      .then(() => {
        const destination = from ? from.pathname + (from.search ?? "") : "/";
        navigate(destination, { replace: true });
      })
      .catch((err) => {
        toast.error(err.message);
      });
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
            disabled={loading}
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
            disabled={loading}
          />
        </FormField>
        <Button type="submit" disabled={loading}>
          {loading ? "Ingresando…" : "Iniciar Sesión"}
          <ArrowRight size={17} />
        </Button>
      </form>
    </AuthLayout>
  );
}
