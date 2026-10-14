import Beneficio from "./Beneficio";
import "./Beneficios.css";

export default function Beneficios() {
  return (
    <section className="product-detail-benefits" aria-label="Beneficios de compra">
      <Beneficio title="Envío Carbono Neutro" icono="♧" />
      <Beneficio title="Garantía de 1 Año" icono="✧" />
      <Beneficio title="30 Días de Prueba" icono="↻" />
    </section>
  );
}
