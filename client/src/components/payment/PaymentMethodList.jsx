import "./PaymentMethodList.css";
import { CreditCard, Wallet } from "lucide-react";
import PaymentMethod from "./PaymentMethod";
import PaymentSection from "./PaymentSection";

export default function PaymentMethodList({ selectedMethod, onClick }) {
  return (
    <PaymentSection
      number="01"
      title="Elegí cómo pagar"
      description="Seleccioná el método de pago que prefieras."
    >
      <div className="payment-method-list__options">
        <PaymentMethod
          method="Tarjeta"
          description="Crédito o débito"
          icon={CreditCard}
          selected={selectedMethod === "card"}
          onClick={() => onClick("card")}
        />
        <PaymentMethod
          method="Mercado Pago"
          description="Billetera digital"
          icon={Wallet}
          selected={selectedMethod === "mp"}
          onClick={() => onClick("mp")}
        />
      </div>
    </PaymentSection>
  );
}
