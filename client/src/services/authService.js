import { API_URL, TOKEN_KEY, USER_KEY } from "../config/constants";

export function getUser() {
  if (!localStorage.getItem(TOKEN_KEY)) {
    localStorage.removeItem(USER_KEY);
    return null;
  }
  try {
    const user = JSON.parse(localStorage.getItem(USER_KEY));
    if (user?.email && ["ADMIN", "USER"].includes(user.role)) return user;
  } catch {}
  logout();
  return null;
}

function loadAuthenticatedUser(token) {
  return fetch(`${API_URL}/api/v1/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  })
    .catch(() => {
      throw new Error("No se pudo conectar con la API.");
    })
    .then((response) => {
      if (response.status === 401) {
        if (localStorage.getItem(TOKEN_KEY) === token) logout();
        return null;
      }
      if (!response.ok)
        throw new Error("No se pudieron obtener los datos de la cuenta.");
      return response.json();
    })
    .then((user) => {
      if (
        user &&
        (!user.id || !user.email || !["ADMIN", "USER"].includes(user.role))
      )
        throw new Error("La API no devolvió un usuario válido.");
      return user;
    });
}

function startSession(token) {
  return loadAuthenticatedUser(token).then((user) => {
    if (!user)
      throw new Error("La sesión no es válida. Volvé a iniciar sesión.");
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    return user;
  });
}

export function login(email, password) {
  return fetch(`${API_URL}/api/v1/auth/authenticate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  })
    .catch(() => {
      throw new Error("No se pudo conectar con la API.");
    })
    .then((response) => {
      if ([400, 401, 403].includes(response.status))
        throw new Error("El correo o la contraseña no son correctos.");
      if (!response.ok)
        throw new Error("No se pudo iniciar sesión. Intentá nuevamente.");
      return response.json();
    })
    .then((data) => {
      if (!data.access_token)
        throw new Error("La API no devolvió un token de acceso.");
      return startSession(data.access_token);
    });
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function register(form) {
  return fetch(`${API_URL}/api/v1/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      firstname: form.firstname.trim(),
      lastname: form.lastname.trim(),
      email: form.email.trim(),
      password: form.password,
    }),
  })
    .catch(() => {
      throw new Error("No se pudo conectar con la API.");
    })
    .then((response) => {
      if ([400, 409].includes(response.status))
        throw new Error(
          "No se pudo crear la cuenta con esos datos. Verificá el correo."
        );
      if (!response.ok)
        throw new Error("No se pudo crear la cuenta. Intentá nuevamente.");
      return response.json();
    })
    .then((data) => {
      if (!data.access_token)
        throw new Error("La API no devolvió un token de acceso.");
      return startSession(data.access_token);
    });
}
