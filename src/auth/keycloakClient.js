import Keycloak from "keycloak-js";
import { keycloakConfig } from "../config/auth.js";

export const keycloak = new Keycloak(keycloakConfig);

let initPromise;

export function initKeycloak() {
  if (!initPromise) {
    initPromise = keycloak.init({
      onLoad: "check-sso",
      pkceMethod: "S256",
      checkLoginIframe: false,
      silentCheckSsoRedirectUri: `${window.location.origin}/silent-check-sso.html`
    });
  }

  return initPromise;
}
