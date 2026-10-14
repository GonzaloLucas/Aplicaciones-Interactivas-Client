export const TOKEN_KEY = "bambu-token";
export const USER_KEY = "bambu-user";
export const API_URL = import.meta.env.VITE_API_URL || "/api";
export const PAGE_SIZE = 5;
export const MOBILE_MAX_WIDTH = 700;

// Deja 64 KB para los demás campos de la solicitud.
export const MAX_UPLOAD_BYTES = 50 * 1024 * 1024 - 64 * 1024;
