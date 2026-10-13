export const money = (value) =>
  new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS" }).format(
    Number(value || 0)
  );

export const productImage = (product) => {
  if (product.portadaBase64) {
    return product.portadaBase64.startsWith("data:")
      ? product.portadaBase64
      : `data:image/jpeg;base64,${product.portadaBase64}`;
  }
  const image =
    product.images?.find((image) => image.esPortada) || product.images?.[0];
  return image ? `data:image/jpeg;base64,${image.file}` : null;
};
