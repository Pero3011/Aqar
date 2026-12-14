import {
  adminAdvisors,
  adminRequestsData,
  clientAppointmentsData,
} from "../data/requests";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

export const requestService = {
  apiBaseUrl: API_BASE_URL,

  async getAdminRequests() {
    await delay();
    return {
      advisors: adminAdvisors,
      requests: adminRequestsData,
    };
  },

  async getClientAppointments() {
    await delay();
    return clientAppointmentsData;
  },
};
