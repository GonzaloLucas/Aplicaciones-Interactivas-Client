import "./PaymentSection.css";

export default function PaymentSection({
  number,
  title,
  description,
  icon: Icon,
  children,
}) {
  return (
    <section className="payment-section">
      <header className="payment-section__header">
        <div className="payment-section__heading">
          <span>{number}</span>
          <h2>{title}</h2>
          {Icon && <Icon size={18} />}
        </div>
        {description && <p>{description}</p>}
      </header>
      <div className="payment-section__content">{children}</div>
    </section>
  );
}
