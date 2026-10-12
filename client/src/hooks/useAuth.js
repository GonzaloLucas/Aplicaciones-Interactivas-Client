import { useState } from "react";
import {
  getUser,
  login as authenticate,
  register as createAccount,
  logout as clearSession,
} from "../services/authService";

export default function useAuth() {
  const [user, setUser] = useState(getUser);

  async function login(email, password) {
    const authenticatedUser = await authenticate(email, password);
    setUser(authenticatedUser);
    return authenticatedUser;
  }

  function logout() {
    clearSession();
    setUser(null);
  }

  async function register(form) {
    const registeredUser = await createAccount(form);
    setUser(registeredUser);
    return registeredUser;
  }

  return { user, authenticated: user !== null, login, register, logout };
}
