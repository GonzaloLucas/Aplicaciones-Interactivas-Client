import { TOKEN_KEY } from "../config/constants";

export function hasSession() {
  return Boolean(localStorage.getItem(TOKEN_KEY));
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY);
}
