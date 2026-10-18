// GET que devuelve JSON. Sirve para cualquier endpoint de endpoints.js.
//
//   getJson(URL_CATEGORIES, { params: { page: 0, size: 3 } })
//   getJson(URL_CART, { token })            // endpoints que requieren login
//
// Lanza un Error si el servidor responde con un código que no es 2xx.
export const getJson = (url, { params, token, signal } = {}) => {
  // El segundo parámetro permite que la URL sea relativa (por ejemplo "/backend/categories").
  const destino = new URL(url, window.location.origin);

  if (params) {
    Object.entries(params).forEach(([clave, valor]) => {
      if (valor !== undefined && valor !== null) {
        destino.searchParams.set(clave, valor);
      }
    });
  }

  const headers = { Accept: "application/json" };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return fetch(destino, { headers, signal }).then((respuesta) => {
    if (!respuesta.ok) {
      throw new Error(`Error ${respuesta.status} al pedir ${destino.pathname}`);
    }

    return respuesta.json();
  });
};
