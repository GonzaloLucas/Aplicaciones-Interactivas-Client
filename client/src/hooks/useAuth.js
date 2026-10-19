import { useState } from "react";
import {
  getUser,
  login as authenticate,
  register as createAccount,
  logout as clearSession,
} from "../services/authService";

export default function useAuth() {
  const [user, setUser] = useState(getUser);

  function login(email, password) {
    return authenticate(email, password).then((authenticatedUser) => {
      setUser(authenticatedUser);
      return authenticatedUser;
    });
  }

  function logout() {
    clearSession();
    setUser(null);
  }

  function register(form) {
    return createAccount(form).then((registeredUser) => {
      setUser(registeredUser);
      return registeredUser;
    });
  }

  return {
    user,
    authenticated: user !== null,
    login,
    register,
    logout,
  };
}
