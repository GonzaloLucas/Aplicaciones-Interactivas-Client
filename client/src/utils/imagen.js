// La API devuelve base64 sin el tipo de archivo: lo detectamos por su cabecera.
export function base64ToImageSrc(base64, tipo) {
  if (!base64) return null;
  if (base64.startsWith("data:")) return base64;

  const content = base64.replace(/\s/g, "");
  if (!tipo) {
    try {
      const header = atob(content.slice(0, 16));
      if (header.startsWith("RIFF") && header.slice(8, 12) === "WEBP") {
        tipo = "image/webp";
      } else if (header.startsWith("\x89PNG\r\n\x1a\n")) {
        tipo = "image/png";
      } else if (header.startsWith("GIF87a") || header.startsWith("GIF89a")) {
        tipo = "image/gif";
      } else {
        tipo = "image/jpeg";
      }
    } catch {
      return null;
    }
  }
  return `data:${tipo};base64,${content}`;
}
