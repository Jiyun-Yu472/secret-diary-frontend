export const keycloakConfig = {
  url: import.meta.env.VITE_KEYCLOAK_URL ?? "http://localhost:18080",
  realm: import.meta.env.VITE_KEYCLOAK_REALM ?? "secret-diary",
  clientId: import.meta.env.VITE_KEYCLOAK_CLIENT_ID ?? "secret-diary-frontend"
};

export const apiConfig = {
  baseUrl: import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8080"
};
