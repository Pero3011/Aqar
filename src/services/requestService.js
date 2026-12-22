import { apiRequest } from "./apiClient";

const PLACEHOLDER_IMAGE = "/images/property-placeholder.svg";

function getInitials(name) {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "CL";
  return (parts[0][0] + (parts[1]?.[0] || "")).toUpperCase();
}

function formatDate(dateValue) {
  if (!dateValue) return "N/A";
  const d = new Date(String(dateValue).slice(0, 10) + "T00:00:00");
  if (Number.isNaN(d.getTime())) return String(dateValue);
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

function makeReference(id) {
  const raw = String(id || "").replace(/-/g, "").slice(0, 8).toUpperCase();
  return raw ? "AQ-" + raw : "AQ-REQUEST";
}

function mapStatus(status) {
  const raw = String(status || "Pending").toLowerCase();
  if (raw === "confirmed") return "Confirmed";
  if (raw === "cancelled") return "Cancelled";
  return "Pending Review";
}

export function mapAdminAppointment(a) {
  const id = a.id ?? a.AppointmentId;
  const clientName = a.clientName ?? a.ClientName ?? "";
  const neighborhood = a.propertyNeighborhood ?? a.PropertyNeighborhood ?? "";
  const city = a.propertyCity ?? a.PropertyCity ?? "";
  const notes = a.notes ?? a.Notes ?? "";

  return {
    id,
    reference: makeReference(id),
    initials: getInitials(clientName),
    avatarClass: "bg-bgLight text-primary",
    clientName,
    email: a.clientEmail ?? a.ClientEmail ?? "",
    phone: a.clientPhone ?? a.ClientPhone ?? "",
    propertyTitle: a.propertyTitle ?? a.PropertyTitle ?? "Untitled Property",
    location: [neighborhood, city].filter(Boolean).join(", "),
    city,
    price:
      "EGP " +
      Number(a.propertyMonthlyPrice ?? a.PropertyMonthlyPrice ?? 0).toLocaleString("en-US") +
      " / mo",
    image: (a.propertyImgUrl ?? a.PropertyImgUrl ?? "") || PLACEHOLDER_IMAGE,
    date: formatDate(a.preferredDate ?? a.PreferredDate),
    dateSortKey: String(a.preferredDate ?? a.PreferredDate ?? ""),
    time: a.timeSlot ?? a.TimeSlot ?? "",
    note: notes ? `"${notes}"` : "",
    status: mapStatus(a.appointmentStatus ?? a.AppointmentStatus),
    rawStatus: String(a.appointmentStatus ?? a.AppointmentStatus ?? "Pending"),
    createdAt: a.createdAt ?? a.CreatedAt ?? null,
  };
}

export const requestService = {
  async getAdminRequests() {
    const data = await apiRequest("/Appointments/admin");
    const list = Array.isArray(data) ? data : [];
    return list.map(mapAdminAppointment);
  },

  async updateRequestStatus(id, status) {
    return apiRequest("/Appointments/" + encodeURIComponent(id) + "/status", {
      method: "PUT",
      body: { status },
    });
  },
};
