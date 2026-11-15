import "./BillingAddress.css";
import { useState } from "react";
import { MapPin } from "lucide-react";
import FormField from "../common/FormField/FormField";
import Input from "../common/Input/Input";
import PaymentSection from "./PaymentSection";

export default function BillingAddress() {
  const [form, setForm] = useState({ province: "", city: "", postalCode: "" });

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  return (
    <PaymentSection
      number="03"
      title="Dirección de facturación"
      description="Ingresá la dirección asociada a tu tarjeta."
      icon={MapPin}
    >
      <FormField label="Provincia">
        <Input
          name="province"
          autoComplete="address-level1"
          placeholder="Ej. Buenos Aires"
          value={form.province}
          onChange={change}
        />
      </FormField>
      <div className="billing-address__row">
        <FormField label="Ciudad">
          <Input
            name="city"
            autoComplete="address-level2"
            placeholder="Ej. La Plata"
            value={form.city}
            onChange={change}
          />
        </FormField>
        <FormField label="Código postal">
          <Input
            name="postalCode"
            autoComplete="postal-code"
            placeholder="Ej. 1900"
            maxLength={10}
            value={form.postalCode}
            onChange={change}
          />
        </FormField>
      </div>
    </PaymentSection>
  );
}
