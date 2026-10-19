export const orderStatus = (status) =>
  ({ PAID: "Pagado", PENDING_PAYMENT: "Pendiente de pago" })[status] || status;

export const orderDate = (date) =>
  date ? new Date(date).toLocaleDateString("es-AR") : "—";
