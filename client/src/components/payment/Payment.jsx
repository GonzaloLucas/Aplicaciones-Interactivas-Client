import "./Payment.css";
import { useState } from "react";
import { Wallet } from "lucide-react";
import PaymentMethodList from "./PaymentMethodList";
import BillingAddress from "./BillingAddress";
import CardInformation from "./CardInformation";

export default function Payment({ disabled = false }) {
  const [selectedMethod, setSelectedMethod] = useState("card");

  return (
    <fieldset className="payment" disabled={disabled}>
      <PaymentMethodList
        selectedMethod={selectedMethod}
        onClick={setSelectedMethod}
      />
      {selectedMethod === "card" ? (
        <>
          <CardInformation />
          <BillingAddress />
        </>
      ) : (
        <div className="payment__wallet">
          <span>
            <Wallet size={28} />
          </span>
          <h3>Elegiste Mercado Pago</h3>
          <p>
            Revisá el resumen de tu pedido y continuá con la confirmación de tu
            compra.
          </p>
        </div>
      )}
    </fieldset>
  );
}
