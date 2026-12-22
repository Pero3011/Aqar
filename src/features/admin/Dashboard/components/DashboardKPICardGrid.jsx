import { ArrowDown, ArrowUp, Building2, Clock, DoorClosed, Key } from "lucide-react";
import DashboardKPICard from "./DashboardKPICard";

function formatRate(rate) {
  const value = Number(rate ?? 0);
  return (value > 0 ? "+" : "") + value.toFixed(1);
}

function DashboardKPICardGrid({ kpiStats = {} }) {
  const active = kpiStats.activeListings || {};
  const rented = kpiStats.rentedUnits || {};
  const available = kpiStats.availableUnits || {};
  const pending = kpiStats.pendingViewings || {};
  const revenue = kpiStats.monthlyRevenue || {};

  const cards = [
    {
      title: "Active Listings",
      icon: Building2,
      value: active.value ?? 0,
      rate: formatRate(active.changePercent),
      rateIcon: Number(active.changePercent ?? 0) < 0 ? ArrowDown : ArrowUp,
      unit: " " + (active.label || "Last Month"),
    },
    {
      title: "Rented Units",
      icon: Key,
      value: rented.value ?? 0,
      rate: formatRate(rented.changePercent),
      rateIcon: Number(rented.changePercent ?? 0) < 0 ? ArrowDown : ArrowUp,
      unit: " " + (rented.label || "occupancy rate"),
    },
    {
      title: "Available Units",
      icon: DoorClosed,
      value: available.value ?? 0,
      rate: formatRate(available.changePercent),
      rateIcon: Number(available.changePercent ?? 0) < 0 ? ArrowDown : ArrowUp,
      unit: " " + (available.label || "ready for viewing"),
    },
    {
      title: "Pending Viewings",
      icon: Clock,
      value: pending.value ?? 0,
      rate: formatRate(pending.changePercent),
      rateIcon: Number(pending.changePercent ?? 0) < 0 ? ArrowDown : ArrowUp,
      unit: " " + (pending.label || "Needs review"),
    },
  ];

  const revenueChange = Number(revenue.changePercent ?? 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      {cards.map((card) => (
        <div key={card.title}>
          <DashboardKPICard {...card} />
        </div>
      ))}

      <div className="flex flex-col justify-between p-4 rounded-xl shadow-medium bg-primary">
        <div className="flex items-center justify-between">
          <h3 className="text-[12px] text-[#7587A7] font-semibold">
            Monthly Revenue
          </h3>
          <span className="bg-[#7D5700]/30 text-[#F4BE5D] px-2 py-1 text-[10px] font-bold rounded-sm">
            {revenueChange > 0 ? "+" : ""}{revenueChange.toFixed(1)}%
          </span>
        </div>

        <div>
          <h1 className="text-2xl font-semibold text-white">
            EGP {Number(revenue.amount ?? 0).toLocaleString("en-US")}
          </h1>
          <span className="flex items-center text-[#7587A7] text-[12px] font-bold gap-2">
            From {revenue.activeLeasesCount ?? 0} active leases
          </span>
        </div>
      </div>
    </div>
  );
}

export default DashboardKPICardGrid;
