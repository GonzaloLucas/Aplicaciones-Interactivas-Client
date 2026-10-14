import "./FooterPagos.css";
// Componente "dumb": barra inferior con medios de pago, seguridad y copyright.
export const FooterPagos = () => {
  const anio = new Date().getFullYear();

  return (
    <div className="FooterPagos">
      <div className="FooterPagos-medios">
        <span className="FooterPagos-etiqueta">PAGOS SEGUROS:</span>
        {/* Íconos de ejemplo. Podés reemplazarlos por imágenes en /assets */}
        <span className="FooterPagos-icono" title="Tarjeta">
          💳
        </span>
        <span className="FooterPagos-icono" title="Billetera virtual">
          👛
        </span>
        <span className="FooterPagos-icono" title="Transferencia bancaria">
          🏦
        </span>
      </div>

      <span className="FooterPagos-seguridad">
        🛡️ Transacciones cifradas SSL de 256 bits
      </span>

      <span className="FooterPagos-copy">
        © {anio} Bambú Market. Armonía con la naturaleza.
      </span>
    </div>
  );
};
