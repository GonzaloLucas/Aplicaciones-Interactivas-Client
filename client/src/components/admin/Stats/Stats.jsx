import "./Stats.css";
import clsx from "clsx";
import { Package, Leaf, Store } from "lucide-react";
import { money } from "../../../utils/formatters";

export default function Stats({ products, categories, sales }) {
  const stats = [
    {
      title: "TOTAL PRODUCTOS",
      value: products.length,
      description: "Productos en tu inventario",
      icon: Package,
      className: "",
    },
    {
      title: "TOTAL CATEGORÍAS",
      value: categories.length,
      description: "Categorías de tu catálogo",
      icon: Leaf,
      className: "",
    },
    {
      title: "TOTAL PEDIDOS PAGADOS",
      value: sales === null ? "—" : money(sales),
      description:
        sales === null
          ? "Importe no disponible"
          : "Importe acumulado de órdenes con estado pagado",
      icon: Store,
      className: "admin-stats__stat--gold",
    },
  ];

  return (
    <section className="admin-stats">
      {stats.map(({ title, value, description, icon: ItemIcon, className }) => (
        <article className={clsx("admin-stats__stat", className)} key={title}>
          <div className="admin-stats__stat-label">
            {title}
            <span>
              <ItemIcon size={18} />
            </span>
          </div>
          <strong>{value}</strong>
          <small>{description}</small>
        </article>
      ))}
    </section>
  );
}
