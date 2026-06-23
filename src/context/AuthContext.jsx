import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { memberApi } from "../api/client.js";
import { keycloak, initKeycloak } from "../auth/keycloakClient.js";
import { ROUTES } from "../constants/routes.js";

const AuthContext = createContext(null);

const initialState = {
  ready: false,
  authenticated: false,
  token: null,
  user: null,
  member: null,
  error: null,
  profileSyncError: null
};

export function AuthProvider({ children }) {
  const [state, setState] = useState(initialState);

  const syncAuthenticatedState = useCallback(async () => {
    if (!keycloak.authenticated) {
      setState({ ...initialState, ready: true });
      return;
    }

    await keycloak.updateToken(20);

    const [profileResult, memberResult] = await Promise.allSettled([
      keycloak.loadUserProfile(),
      memberApi.getMe(keycloak.token)
    ]);

    const profile = profileResult.status === "fulfilled" ? profileResult.value : null;
    const member = memberResult.status === "fulfilled" ? memberResult.value : null;

    setState({
      ready: true,
      authenticated: true,
      token: keycloak.token,
      user: buildUser(profile, member),
      member,
      error: null,
      profileSyncError: memberResult.status === "rejected" ? memberResult.reason : null
    });
  }, []);

  useEffect(() => {
    let mounted = true;

    initKeycloak()
      .then(() => {
        if (!mounted) {
          return;
        }
        keycloak.onTokenExpired = () => {
          keycloak.updateToken(30).catch(() => keycloak.login());
        };
        return syncAuthenticatedState();
      })
      .catch((error) => {
        if (!mounted) {
          return;
        }
        setState({ ...initialState, ready: true, error });
      });

    return () => {
      mounted = false;
    };
  }, [syncAuthenticatedState]);

  const login = useCallback((redirectUri = window.location.href) => {
    return keycloak.login({ redirectUri });
  }, []);

  const logout = useCallback(() => {
    return keycloak.logout({ redirectUri: `${window.location.origin}${ROUTES.main}` });
  }, []);

  const register = useCallback((redirectUri = window.location.href) => {
    return keycloak.register({ redirectUri });
  }, []);

  const getToken = useCallback(async () => {
    if (!keycloak.authenticated) {
      return null;
    }

    await keycloak.updateToken(20);
    setState((current) => ({ ...current, token: keycloak.token }));
    return keycloak.token;
  }, []);

  const value = useMemo(
    () => ({
      ...state,
      login,
      logout,
      register,
      getToken,
      refreshMember: syncAuthenticatedState
    }),
    [getToken, login, logout, register, state, syncAuthenticatedState]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}

function buildUser(profile, member) {
  const token = keycloak.tokenParsed ?? {};
  const profileName = [profile?.firstName, profile?.lastName].filter(Boolean).join(" ");

  return {
    subject: token.sub,
    username: token.preferred_username ?? profile?.username ?? member?.username,
    email: token.email ?? profile?.email ?? member?.email,
    displayName: member?.displayName ?? token.name ?? profileName ?? token.preferred_username,
    roles: extractRoles(token)
  };
}

function extractRoles(token) {
  const realmRoles = token.realm_access?.roles ?? [];
  const clientRoles = Object.values(token.resource_access ?? {}).flatMap((access) => access.roles ?? []);

  return Array.from(new Set([...realmRoles, ...clientRoles]))
    .filter((role) => !role.startsWith("default-roles-"))
    .sort();
}
