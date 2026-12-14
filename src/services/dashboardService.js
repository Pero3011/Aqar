import {
  dashboardNewlyListed,
  dashboardOccupancyData,
  dashboardRecentViewingRequests,
  dashboardRevenueData,
  dashboardTerritoryData,
  dashboardViewingFunnelData,
} from "../data/dashboard";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

export const dashboardService = {
  apiBaseUrl: API_BASE_URL,

  async getOccupancyMix() {
    await delay();
    return dashboardOccupancyData;
  },

  async getRevenueTrend() {
    await delay();
    return dashboardRevenueData;
  },

  async getViewingFunnel() {
    await delay();
    return dashboardViewingFunnelData;
  },

  async getTerritorySpread() {
    await delay();
    return dashboardTerritoryData;
  },

  async getRecentViewingRequests() {
    await delay();
    return dashboardRecentViewingRequests;
  },

  async getNewlyListed() {
    await delay();
    return dashboardNewlyListed;
  },
};
