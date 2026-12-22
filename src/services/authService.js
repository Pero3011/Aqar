import { apiRequest } from "./apiClient";

function mapAuthUser(data) {
  if (!data) return null;
  return {
    id: data.userId ?? data.UserId ?? null,
    name: data.fullName ?? data.FullName ?? "",
    email: data.email ?? data.Email ?? "",
    role: String(data.role ?? data.Role ?? "Client").toLowerCase(),
  };
}

export const authService = {
  async register({ fullName, email, password }) {
    const data = await apiRequest("/Auth/register", {
      method: "POST",
      body: { fullName, email, password },
    });
    return { user: mapAuthUser(data) };
  },

  async login(email, password) {
    const data = await apiRequest("/Auth/login", {
      method: "POST",
      body: { email, password },
    });
    return { user: mapAuthUser(data) };
  },

  async me() {
    const data = await apiRequest("/Auth/me");
    return { user: mapAuthUser(data) };
  },

  async logout() {
    try {
      await apiRequest("/Auth/logout", { method: "POST" });
    } catch {
      // Ignore network/logout errors; local state will still be cleared.
    }
  },
};
