/** Gateway (or monolith) base URL — set VITE_API_BASE_URL in .env for Docker / prod. */
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";
