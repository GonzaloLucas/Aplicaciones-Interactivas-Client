import "./Table.css";
import clsx from "clsx";

export default function Table({
  children,
  className,
  emptyState,
  footer,
  variant = "card",
}) {
  return (
    <section
      className={clsx(
        {
          "table-card": variant === "card",
        },
        className
      )}
    >
      <div className="table" tabIndex={0}>
        <table>{children}</table>
        {emptyState}
      </div>
      {footer}
    </section>
  );
}
