// src/utils/imagenes.js
// esto basimcamente para que si no hay imagne, se muestre un texto
export const PLACEHOLDER =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100'>" +
      "<rect width='100%' height='100%' fill='#EBF5D5'/>" +
      "<text x='50%' y='54%' font-size='12' text-anchor='middle' fill='#7a957a' font-family='sans-serif'>Producto</text>" +
    '</svg>'
  );

// El backend manda la foto como texto en base64 (portadaBase64).
// Para usarla en un <img src="..."> hay que anteponer "data:image/jpeg;base64,".
// Si el producto no tiene foto, devolvemos el placeholder.
export const imagenDesdeBase64 = (base64) =>
  base64 ? `data:image/jpeg;base64,${base64}` : PLACEHOLDER;
