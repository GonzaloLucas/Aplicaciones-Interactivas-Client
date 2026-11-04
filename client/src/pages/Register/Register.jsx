import "./Register.css";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { Mail, LockKeyhole, ArrowRight, UserRound } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import AuthLayout from "../../components/auth/AuthLayout/AuthLayout";
import AuthInput from "../../components/auth/AuthInput/AuthInput";
import Button from "../../components/common/Button/Button";
import FormField from "../../components/common/FormField/FormField";
import { register, fetchUser } from "../../redux/authSlice";

function validate(form) {
  const errors = {};
  if (!form.firstname.trim()) errors.firstname = "Ingresá tu nombre.";
  if (!form.lastname.trim()) errors.lastname = "Ingresá tu apellido.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = "Ingresá un correo válido.";
  if (form.password.length < 8)
    errors.password = "Usá una contraseña de al menos 8 caracteres.";
  if (!form.confirmPassword || form.confirmPassword !== form.password)
    errors.confirmPassword = "Las contraseñas deben coincidir.";
  return errors;
}

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const loading = useSelector((state) => state.auth.loading);
  const dispatch = useDispatch();
  const location = useLocation();
  const from = location.state?.from;

  function change(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
    setErrors((current) => ({
      ...current,
      [name]: "",
      ...(name === "password" ? { confirmPassword: "" } : {}),
    }));
  }

  function submit(event) {
    event.preventDefault();
    if (loading) return;
    const fieldErrors = validate(form);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length) return;
    dispatch(register(form))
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
      title="Creá tu cuenta"
      description="Registrate para empezar a comprar en Bambú Market."
      footer={
        <>
          <Link to="/">Volver a la tienda</Link>
        </>
      }
    >
      <form className="register-form" onSubmit={submit} noValidate>
        <FormField label="Nombre" error={errors.firstname}>
          <AuthInput
            icon={UserRound}
            name="firstname"
            placeholder="Tu nombre"
            autoComplete="given-name"
            value={form.firstname}
            onChange={change}
            disabled={loading}
          />
        </FormField>
        <FormField label="Apellido" error={errors.lastname}>
          <AuthInput
            icon={UserRound}
            name="lastname"
            placeholder="Tu apellido"
            autoComplete="family-name"
            value={form.lastname}
            onChange={change}
            disabled={loading}
          />
        </FormField>
        <FormField label="Correo electrónico" error={errors.email}>
          <AuthInput
            icon={Mail}
            name="email"
            type="email"
            placeholder="ejemplo@correo.com"
            autoComplete="email"
            value={form.email}
            onChange={change}
            disabled={loading}
          />
        </FormField>
        <FormField label="Contraseña" error={errors.password}>
          <AuthInput
            icon={LockKeyhole}
            name="password"
            placeholder="Mínimo 8 caracteres"
            type="password"
            autoComplete="new-password"
            value={form.password}
            onChange={change}
            disabled={loading}
          />
        </FormField>
        <FormField label="Confirmar contraseña" error={errors.confirmPassword}>
          <AuthInput
            icon={LockKeyhole}
            name="confirmPassword"
            placeholder="Repetí tu contraseña"
            type="password"
            autoComplete="new-password"
            value={form.confirmPassword}
            onChange={change}
            disabled={loading}
          />
        </FormField>
        <Button type="submit" disabled={loading}>
          {loading ? "Creando cuenta…" : "Crear Cuenta"}
          <ArrowRight size={17} />
        </Button>
      </form>
    </AuthLayout>
  );
}
