import { useParams, useNavigate } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import Button from "../../components/common/Button/Button";
import "./OrderConfirmation.css";

export default function OrderConfirmation() {
  const navigate = useNavigate();
  const {id} = useParams();

  return (
    <main className="order-confirmation">
      <CheckCircle2 className="order-confirmation__icon" size={64} />
      <h2>¡Gracias por tu compra consciente!</h2>
      <p>Tu orden #{id} fue registrada.</p>

      <div className="order-confirmation__actions">
        <Button onClick={() => navigate("/mis-ordenes")}>
          Ver mis órdenes
        </Button>
        <Button variant="secondary" onClick={() => navigate("/")}>
          Seguir comprando
        </Button>
      </div>
    </main>
  );
}