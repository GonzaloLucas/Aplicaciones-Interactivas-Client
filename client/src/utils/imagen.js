// El backend devuelve las imágenes como base64 "pelado" (sin prefijo).
// Esto lo convierte en algo que se puede poner directo en <img src="...">.
// Los navegadores muestran bien un PNG aunque se declare como JPEG.
export const base64ToImageSrc = (base64, tipo = "image/jpeg") =>
  base64 ? `data:${tipo};base64,${base64}` : null;
