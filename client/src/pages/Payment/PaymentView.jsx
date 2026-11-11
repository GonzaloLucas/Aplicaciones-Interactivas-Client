import "./PaymentView.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Check, ShoppingBag } from "lucide-react";
import { useCart } from "../../hooks/useCart";
import Payment from "../../components/payment/Payment";
import PaymentSummary from "../../components/payment/PaymentSummary";
import Alert from "../../components/common/Alert/Alert";
import Loader from "../../components/common/Loader/Loader";

export default function PaymentView() {
  const {
    items,
    cargando,
    error,
    subtotal,
    subtotalOriginal,
    ahorro,
    finalizarCompra,
  } = useCart();
  const [isPaying, setIsPaying] = useState(false);
  const navigate = useNavigate();

  function handleCheckout() {
    if (isPaying) return;
    setIsPaying(true);
    finalizarCompra()
      .then((orden) => {
        if (orden)
          navigate(`/orden-confirmada/${orden.id}`, { state: { orden } });
      })
      .finally(() => setIsPaying(false));
  }

  return (
    <main className="payment-view">
      <Link className="payment-view__back" to="/cart">
        <ArrowLeft size={16} /> Volver al carrito
      </Link>
      <div className="payment-view__heading">
        <div>
          <span className="payment-view__eyebrow">YA CASI ES TUYO</span>
          <h1>Finalizá tu compra</h1>
          <p>Un último paso para recibir tus productos de bambú.</p>
        </div>
        <ol className="payment-view__steps">
          <li className="payment-view__step--complete">
            <span>
              <Check size={14} />
            </span>{" "}
            Carrito
          </li>
          <li className="payment-view__step--current">
            <span>2</span> Pago
          </li>
          <li>
            <span>3</span> Confirmación
          </li>
        </ol>
      </div>
      {error && (
        <div className="payment-view__alert">
          <Alert>{error}</Alert>
        </div>
      )}
      {cargando ? (
        <Loader text="Preparando tu compra…" />
      ) : items.length ? (
        <div className="payment-view__grid">
          <Payment disabled={isPaying} />
          <PaymentSummary
            items={items}
            subtotal={subtotal}
            subtotalOriginal={subtotalOriginal}
            ahorro={ahorro}
            isPaying={isPaying}
            onCheckout={handleCheckout}
          />
        </div>
      ) : (
        <section className="payment-view__empty">
          <span className="payment-view__empty-icon">
            <ShoppingBag size={30} />
          </span>
          <h2>
            {error
              ? "No pudimos preparar tu compra"
              : "Tu próxima compra empieza en la tienda"}
          </h2>
          <p>
            {error
              ? "Volvé al carrito para revisar tus productos e intentá nuevamente."
              : "Agregá tus productos favoritos al carrito para continuar con el pago."}
          </p>
          <Link to={error ? "/cart" : "/search"}>
            {error ? "Ir al carrito" : "Explorar productos"}{" "}
            <ArrowLeft size={16} />
          </Link>
        </section>
      )}
    </main>
  );
}
