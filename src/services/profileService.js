import { apiRequest } from "./apiClient";

export function mapProfile(data) {
  if (!data) return null;
  return {
    id: data.userId ?? data.UserId,
    fullName: data.fullName ?? data.FullName ?? "",
    email: data.email ?? data.Email ?? "",
    phoneNumber: data.phoneNumber ?? data.PhoneNumber ?? "",
    location: data.location ?? data.Location ?? "",
    preferredContactMethod: data.preferredContactMethod ?? data.PreferredContactMethod ?? "Email Only",
    role: String(data.role ?? data.Role ?? "Client").toLowerCase(),
    createdAt: data.createdAt ?? data.CreatedAt ?? null,
  };
}

export const profileService = {
  async getProfile() {
    const data = await apiRequest("/Profile");
    return mapProfile(data);
  },

  async updateProfile({ fullName, email, phoneNumber, location, preferredContactMethod }) {
    const data = await apiRequest("/Profile", {
      method: "PUT",
      body: { fullName, email, phoneNumber, location, preferredContactMethod },
    });
    return mapProfile(data);
  },

  async changePassword({ currentPassword, newPassword, confirmPassword }) {
    return apiRequest("/Profile/password", {
      method: "PUT",
      body: { currentPassword, newPassword, confirmPassword },
    });
  },
};
