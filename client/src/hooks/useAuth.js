import { useState } from "react";
import { hasSession, logout as clearSession } from "../services/authService";

export default function useAuth() {
  const [authenticated, setAuthenticated] = useState(hasSession);

  function logout() {
    clearSession();
    setAuthenticated(false);
  }

  return { authenticated, logout };
}
