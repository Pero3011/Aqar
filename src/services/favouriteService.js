import { initialFavouritesData } from "../data/favourites";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

export const favouriteService = {
  apiBaseUrl: API_BASE_URL,

  async getFavourites() {
    await delay();
    return initialFavouritesData;
  },
};
