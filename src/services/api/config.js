// Render URL in production; empty in local dev (uses Vite proxy)
const apiOrigin = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

// Build the full URL for an API path
export function buildApiUrl(path) {
  return apiOrigin ? `${apiOrigin}${path}` : `/api${path}`;
}

// fetch that always sends cookies (needed for login)
export function apiFetch(path, options = {}) {
  return fetch(buildApiUrl(path), { ...options, credentials: "include" });
}

export { apiOrigin };
