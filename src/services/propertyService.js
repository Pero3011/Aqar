import {
  findPropertyById,
  inventoryPropertiesData,
  propertiesData,
  similarPropertiesData,
} from "../data/properties";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

export const propertyService = {
  apiBaseUrl: API_BASE_URL,

  async getProperties() {
    await delay();
    return propertiesData;
  },

  async getSimilarProperties() {
    await delay();
    return similarPropertiesData;
  },

  async getPropertyById(id) {
    await delay();
    return findPropertyById(id) || null;
  },

  async getInventoryProperties() {
    await delay();
    return inventoryPropertiesData;
  },
};
