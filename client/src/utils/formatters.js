import { base64ToImageSrc } from "./imagen";

export const money = (value) =>
  new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS" }).format(
    Number(value || 0)
  );

export const productImage = (product) => {
  if (product.portadaBase64) {
    return base64ToImageSrc(product.portadaBase64);
  }
  const image =
    product.images?.find((image) => image.esPortada) || product.images?.[0];
  return image ? base64ToImageSrc(image.file, image.contentType) : null;
};
