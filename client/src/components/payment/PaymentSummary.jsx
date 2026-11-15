import "./PaymentSummary.css";
import { ArrowRight, Leaf, Package } from "lucide-react";
import Button from "../common/Button/Button";
import { formatearPrecio } from "../../utils/precio";
import { base64ToImageSrc } from "../../utils/imagen";

export default function PaymentSummary({
  items,
  subtotal,
  subtotalOriginal,
  ahorro,
  isPaying,
  onCheckout,
}) {
  const count = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <aside className="payment-summary">
      <div className="payment-summary__card">
        <div className="payment-summary__heading">
          <h2>Tu pedido</h2>
          <span>
            {count} {count === 1 ? "artículo" : "artículos"}
          </span>
        </div>
        <div className="payment-summary__items">
          {items.map((item) => {
            const image = base64ToImageSrc(item.portadaBase64);
            return (
              <div className="payment-summary__item" key={item.productId}>
                <div className="payment-summary__photo">
                  {image ? (
                    <img src={image} alt={item.name} />
                  ) : (
                    <Package size={22} />
                  )}
                </div>
                <div className="payment-summary__item-info">
                  <strong>{item.name}</strong>
                  <small>Cantidad: {item.quantity}</small>
                </div>
                <span>{formatearPrecio(item.price * item.quantity)}</span>
              </div>
            );
          })}
        </div>
        <dl className="payment-summary__breakdown">
          <div>
            <dt>Subtotal</dt>
            <dd>{formatearPrecio(subtotalOriginal)}</dd>
          </div>
          {ahorro > 0 && (
            <div className="payment-summary__discount">
              <dt>Descuentos</dt>
              <dd>−{formatearPrecio(ahorro)}</dd>
            </div>
          )}
          <div className="payment-summary__total">
            <dt>Total a pagar</dt>
            <dd>{formatearPrecio(subtotal)}</dd>
          </div>
        </dl>
        {ahorro > 0 && (
          <p className="payment-summary__savings">
            Ahorrás {formatearPrecio(ahorro)} en esta compra
          </p>
        )}
        <Button
          className="payment-summary__submit"
          disabled={isPaying}
          onClick={onCheckout}
        >
          {isPaying ? "Procesando compra…" : "Confirmar compra"}
          <ArrowRight size={17} />
        </Button>
        <p className="payment-summary__caption">
          Revisá tu pedido antes de confirmar.
        </p>
      </div>
      <div className="payment-summary__footnote">
        <Leaf size={22} />
        <p>
          <strong>Una elección más consciente</strong>
          <span>Gracias por elegir productos de bambú para tu día a día.</span>
        </p>
      </div>
    </aside>
  );
}
