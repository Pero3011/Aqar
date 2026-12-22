import { apiRequest } from "./apiClient";

const PLACEHOLDER_IMAGE = "/images/property-placeholder.svg";

function formatShortDate(dateValue) {
  if (!dateValue) return "N/A";
  const d = new Date(dateValue + "T00:00:00");
  if (Number.isNaN(d.getTime())) return String(dateValue);
  return d.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
}

function formatTime(timeValue) {
  if (!timeValue) return "N/A";
  const parts = String(timeValue).split(":").map(Number);
  if (parts.length < 2 || parts.some(Number.isNaN)) return String(timeValue);
  const hours = parts[0];
  const minutes = parts[1];
  const period = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 || 12;
  return hour12 + ":" + String(minutes).padStart(2, "0") + " " + period;
}

function titleCaseStatus(status) {
  const raw = String(status || "Pending").toLowerCase();
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

function mapDashboard(data) {
  if (!data) return null;
  const k = data.kpiStats || data.KpiStats || {};
  const g = data.graphStats || data.GraphStats || {};
  const recent = data.recentViewingRequests || data.RecentViewingRequests || {};
  const newly = data.newlyListed || data.NewlyListed || {};

  const occupancy = g.occupancyMix || g.OccupancyMix || {};
  const availableValue = Number(occupancy.availableUnits ?? 0);
  const rentedValue = Number(occupancy.rentedUnits ?? 0);
  const availablePercent = Number(occupancy.availablePercent ?? 0).toFixed(1);
  const rentedPercent = Number(occupancy.rentedPercent ?? 0).toFixed(1);

  const funnel = g.viewingFunnel || g.ViewingFunnel || {};
  const confirmedCount = Number(funnel.confirmedAppointments ?? 0);
  const pendingCount = Number(funnel.pendingAppointments ?? 0);
  const cancelledCount = Number(funnel.cancelledAppointments ?? 0);

  const revenue = g.revenueTrend || g.RevenueTrend || {};
  const revenuePoints = Array.isArray(revenue.points || revenue.Points)
    ? (revenue.points || revenue.Points)
    : [];
  const revenueItems = revenuePoints.map((point, index) => {
    const millions = Number(point.revenue ?? 0) / 1000000;
    const isLast = index === revenuePoints.length - 1;
    return {
      month: point.label || formatShortDate(point.monthStart).slice(0, 3),
      revenue: Number(millions.toFixed(2)),
      label: isLast ? millions.toFixed(2) + "M" : "",
      active: isLast,
    };
  });

  const territory = g.territorySpread || g.TerritorySpread || {};
  const territoryItems = Array.isArray(territory.items || territory.Items)
    ? (territory.items || territory.Items)
    : [];
  const maxTerritoryCount = Math.max(1, ...territoryItems.map((t) => Number(t.propertyCount ?? 0)));

  const recentItems = Array.isArray(recent.items || recent.Items)
    ? (recent.items || recent.Items)
    : [];
  const newlyItems = Array.isArray(newly.items || newly.Items)
    ? (newly.items || newly.Items)
    : [];

  return {
    kpiStats: {
      activeListings: mapMetric(k.activeListings || k.ActiveListings),
      rentedUnits: mapMetric(k.rentedUnits || k.RentedUnits),
      availableUnits: mapMetric(k.availableUnits || k.AvailableUnits),
      pendingViewings: mapMetric(k.pendingViewings || k.PendingViewings),
      monthlyRevenue: {
        amount: Number(k.monthlyRevenue?.amount ?? k.MonthlyRevenue?.Amount ?? 0),
        changePercent: Number(k.monthlyRevenue?.changePercent ?? k.MonthlyRevenue?.ChangePercent ?? 0),
        activeLeasesCount: Number(k.monthlyRevenue?.activeLeasesCount ?? k.MonthlyRevenue?.ActiveLeasesCount ?? 0),
      },
    },
    occupancyMix: [
      {
        name: "Available",
        value: availableValue,
        percent: availablePercent + "%",
        color: "#38B57C",
        dotColor: "bg-[#38B57C]",
      },
      {
        name: "Rented",
        value: rentedValue,
        percent: rentedPercent + "%",
        color: "#0B1F3A",
        dotColor: "bg-primary",
      },
    ],
    viewingFunnel: {
      totalDispatches: Number(funnel.totalDispatches ?? 0),
      conversionRatePercent: Number(funnel.conversionRatePercent ?? 0),
      items: [
        { count: confirmedCount, label: "Confirmed", boxColor: "bg-emerald-50", textColor: "text-emerald-800" },
        { count: pendingCount, label: "Pending", boxColor: "bg-amber-50", textColor: "text-amber-800" },
        { count: cancelledCount, label: "Cancelled", boxColor: "bg-rose-50", textColor: "text-rose-800" },
      ],
    },
    revenueTrend: {
      items: revenueItems,
      periodLabel: revenue.periodLabel || revenue.PeriodLabel || "",
      startingAmount: Number(revenue.startingAmount ?? revenue.StartingAmount ?? 0),
      latestAmount: Number(revenue.latestAmount ?? revenue.LatestAmount ?? 0),
      periodChangePercent: Number(revenue.periodChangePercent ?? revenue.PeriodChangePercent ?? 0),
      periodSummaryLabel: revenue.periodSummaryLabel || revenue.PeriodSummaryLabel || "Total",
    },
    territorySpread: {
      items: territoryItems.map((t) => {
        const count = Number(t.propertyCount ?? 0);
        const width = Math.max(6, Math.round((count / maxTerritoryCount) * 100));
        return {
          name: t.territory || "Unknown",
          count,
          barWidth: "w-[" + width + "%]",
        };
      }),
      highestDemandNote: territory.highestDemandNote || "",
    },
    recentViewingRequests: {
      actionRequiredCount: Number(recent.actionRequiredCount ?? 0),
      totalCount: Number(recent.totalCount ?? 0),
      shownCount: Number(recent.shownCount ?? recentItems.length),
      items: recentItems.map((item) => ({
        id: item.id,
        initials: item.clientInitials || "AC",
        avatarClass: "bg-primary text-white",
        clientName: item.clientName || "",
        clientEmail: item.clientEmail || "",
        propertyImage: PLACEHOLDER_IMAGE,
        propertyTitle: item.propertyTitle || "",
        propertyLocation: item.propertyLocation || "",
        date: formatShortDate(item.slotDate),
        time: formatTime(item.slotTime),
        status: titleCaseStatus(item.status),
      })),
    },
    newlyListed: {
      regionLabel: newly.regionLabel || "Cairo Metro",
      totalInventoryCount: Number(newly.totalInventoryCount ?? 0),
      items: newlyItems.map((item) => ({
        id: item.id,
        title: item.title || "",
        details: [item.territory, item.bedrooms + " Beds", item.areaSqm + " sqm"]
          .filter(Boolean)
          .join(" • "),
        price: (item.currency || "EGP") + " " + Number(item.monthlyRent ?? 0).toLocaleString("en-US"),
        timeAgo: item.relativeListedLabel || "Recently",
        image: item.thumbnailUrl || PLACEHOLDER_IMAGE,
        status: titleCaseStatus(item.status),
      })),
    },
  };
}

function mapMetric(metric) {
  return {
    value: Number(metric?.value ?? 0),
    changePercent: Number(metric?.changePercent ?? 0),
    label: metric?.label || "",
  };
}

export const dashboardService = {
  async getDashboard({
    kpiDateMode = "Month",
    graphDateMode = "HalfYear",
    viewingRequestsLimit = 5,
    newlyListedLimit = 4,
    regionLabel = "Cairo Metro",
  } = {}) {
    const params = new URLSearchParams({
      kpiDateMode,
      graphDateMode,
      viewingRequestsLimit: String(viewingRequestsLimit),
      newlyListedLimit: String(newlyListedLimit),
      regionLabel,
    });
    const data = await apiRequest("/Dashboard/GetDashboardStats?" + params.toString());
    return mapDashboard(data);
  },
};
