import { API_URL, TOKEN_KEY } from "../config/constants";
import { logout } from "./authService";

export function request(path, options = {}) {
  const token = localStorage.getItem(TOKEN_KEY);
  const headers = { ...options.headers };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  if (options.body && !(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }

  return fetch(`${API_URL}${path}`, { ...options, headers })
    .catch(() => {
      throw new Error("No se pudo conectar con la API.");
    })
    .then((response) => {
      if (response.status === 401) {
        if (token && localStorage.getItem(TOKEN_KEY) === token) {
          logout();
          window.location.reload();
        }
        throw new Error(
          "La sesión no es válida o venció. Volvé a iniciar sesión."
        );
      }
      if (!response.ok) {
        if (response.status === 403)
          throw new Error("No tenés permiso para realizar esta operación.");
        throw new Error(
          "No se pudo completar la operación. Intentá nuevamente."
        );
      }
      if (response.status === 204) {
        return null;
      }
      return response.json();
    });
}
