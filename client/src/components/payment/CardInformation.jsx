import "./CardInformation.css";
import { useState } from "react";
import { CreditCard } from "lucide-react";
import FormField from "../common/FormField/FormField";
import Input from "../common/Input/Input";
import PaymentSection from "./PaymentSection";

export default function CardInformation() {
  const [form, setForm] = useState({
    number: "",
    holder: "",
    expiry: "",
    code: "",
  });

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  return (
    <PaymentSection number="02" title="Datos de la tarjeta" icon={CreditCard}>
      <FormField label="Número de tarjeta">
        <Input
          name="number"
          inputMode="numeric"
          autoComplete="cc-number"
          placeholder="0000 0000 0000 0000"
          maxLength={23}
          value={form.number}
          onChange={change}
        />
      </FormField>
      <FormField label="Nombre del titular">
        <Input
          name="holder"
          autoComplete="cc-name"
          placeholder="Como aparece en la tarjeta"
          value={form.holder}
          onChange={change}
        />
      </FormField>
      <div className="card-information__row">
        <FormField label="Vencimiento">
          <Input
            name="expiry"
            inputMode="numeric"
            autoComplete="cc-exp"
            placeholder="MM/AA"
            maxLength={5}
            value={form.expiry}
            onChange={change}
          />
        </FormField>
        <FormField label="Código de seguridad">
          <Input
            name="code"
            type="password"
            inputMode="numeric"
            autoComplete="cc-csc"
            placeholder="•••"
            maxLength={4}
            value={form.code}
            onChange={change}
          />
        </FormField>
      </div>
      <p className="card-information__note">
        Encontrá el código de seguridad al dorso de tu tarjeta.
      </p>
    </PaymentSection>
  );
}
