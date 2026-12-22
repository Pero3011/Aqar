import { apiRequest } from "./apiClient";

export const favouriteService = {
  async getFavourites() {
    const data = await apiRequest("/Favorites");
    return Array.isArray(data) ? data : [];
  },

  async addFavourite(propertyId) {
    await apiRequest("/Favorites/" + encodeURIComponent(propertyId), { method: "PUT" });
  },

  async removeFavourite(propertyId) {
    await apiRequest("/Favorites/" + encodeURIComponent(propertyId), { method: "DELETE" });
  },
};
