import { apiConfig } from "../config/auth.js";

export async function apiFetch(path, { token, headers, ...options } = {}) {
  const response = await fetch(toApiUrl(path), {
    ...options,
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...headers
    }
  });

  if (!response.ok) {
    throw new Error(`API request failed with ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  const contentType = response.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    return response.json();
  }

  return response.text();
}

export const memberApi = {
  getMe(token) {
    return apiFetch("/api/members/me", { token });
  },

  updateMe(token, payload) {
    return apiFetch("/api/members/me", {
      token,
      method: "PUT",
      body: JSON.stringify(payload)
    });
  }
};

function toApiUrl(path) {
  if (path.startsWith("http")) {
    return path;
  }

  return `${apiConfig.baseUrl}${path}`;
}
