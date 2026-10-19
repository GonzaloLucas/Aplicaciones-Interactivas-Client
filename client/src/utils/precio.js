// Formatea un número como precio argentino: 12500 -> "$ 12.500,00"
// Si la moneda no es pesos argentinos, cambiá "ARS".
export const formatearPrecio = (valor) =>
  typeof valor === "number"
    ? valor.toLocaleString("es-AR", { style: "currency", currency: "ARS" })
    : "";
