import { apiRequest } from "./apiClient";

function normalizeStatus(status) {
  return String(status || "").toLowerCase();
}

export function mapAppointment(a) {
  const statusRaw = a.status ?? a.Status ?? "Pending";
  const status = statusRaw.charAt(0).toUpperCase() + statusRaw.slice(1).toLowerCase();
  return {
    id: a.id ?? a.Id,
    status,
    statusKey: normalizeStatus(statusRaw),
    preferredDate: a.preferredDate ?? a.PreferredDate,
    timeSlot: a.timeSlot ?? a.TimeSlot ?? "",
    notes: a.notes ?? a.Notes ?? "",
    createdAt: a.createdAt ?? a.CreatedAt,
    propertyId: a.propertyId ?? a.PropertyId,
    propertyTitle: a.propertyTitle ?? a.PropertyTitle ?? "Property",
    propertyNeighborhood: a.propertyNeighborhood ?? a.PropertyNeighborhood ?? "",
    propertyCity: a.propertyCity ?? a.PropertyCity ?? "",
    propertyLocation: [a.propertyNeighborhood ?? a.PropertyNeighborhood, a.propertyCity ?? a.PropertyCity].filter(Boolean).join(", "),
    propertyMonthlyPrice: Number(a.propertyMonthlyPrice ?? a.PropertyMonthlyPrice ?? 0),
    propertyImgUrl: a.propertyImgUrl ?? a.PropertyImgUrl ?? "",
  };
}

export const appointmentService = {
  async getMine() {
    // Fetch all pages from API, then frontend will filter/sort/paginate.
    const pageSize = 50;
    let page = 1;
    let all = [];
    let total = Infinity;
    while (all.length < total) {
      const data = await apiRequest("/Appointments/mine?page=" + page + "&pageSize=" + pageSize + "&sort=upcoming");
      const items = Array.isArray(data?.items) ? data.items : (Array.isArray(data?.Items) ? data.Items : []);
      total = Number(data?.totalCount ?? data?.TotalCount ?? items.length);
      all = all.concat(items.map(mapAppointment));
      if (items.length === 0) break;
      page += 1;
      if (page > 20) break; // safety
    }
    return { items: all, totalCount: total === Infinity ? all.length : total };
  },

  async getMyStats() {
    const data = await apiRequest("/Appointments/mine/stats");
    return {
      total: Number(data?.totalAppointments ?? data?.TotalAppointments ?? 0),
      pending: Number(data?.pendingAppointments ?? data?.PendingAppointments ?? 0),
      confirmed: Number(data?.confirmedAppointments ?? data?.ConfirmedAppointments ?? 0),
      cancelled: Number(data?.cancelledAppointments ?? data?.CancelledAppointments ?? 0),
    };
  },

  async bookAppointment({ propertyId, preferredDate, timeSlot, notes }) {
    return apiRequest("/Appointments", {
      method: "POST",
      body: { propertyId, preferredDate, timeSlot, notes },
    });
  },

  async cancelAppointment(id) {
    return apiRequest("/Appointments/" + encodeURIComponent(id) + "/cancel", { method: "PUT" });
  },

  async updateNotes(id, notes) {
    return apiRequest("/Appointments/" + encodeURIComponent(id) + "/notes", {
      method: "PUT",
      body: { notes },
    });
  },

  async getBookedSlots(propertyId, date) {
    const data = await apiRequest(
      "/Appointments/property/" + encodeURIComponent(propertyId) + "/booked-slots?date=" + encodeURIComponent(date),
    );
    return Array.isArray(data) ? data : [];
  },
};
