import {
  ArrowUp,
  Building2,
  Circle,
  Clock,
  DoorClosed,
  ExclamationMark,
  Icon,
  Key,
} from "lucide-react";
import DashboardKPICard from "./DashboardKPICard";

const cards = [
  {
    title: "Active Listings",
    icon: Building2,
    value: 142,
    rate: 12,
    rateIcon: ArrowUp,
    unit: "Last Month",
  },
  {
    title: "Rented Units",
    icon: Key,
    value: 58,
    rate: 40.8,
    rateIcon: "null",
    unit: "occupancy rate",
  },
  {
    title: "Available Units",
    icon: DoorClosed,
    value: 84,
    rate: 59.2,
    rateIcon: Circle,
    unit: "ready for viewing",
  },
  {
    title: "Pending Viewings",
    icon: Clock,
    value: 14,
    rate: 24,
    rateIcon: ExclamationMark,
    unit: "Neads review",
  },
];

function DashboardKPICardGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      {cards.map((card, index) => (
        <div key={index}>
          <DashboardKPICard {...card} />
        </div>
      ))}

      <div className="flex flex-col justify-between p-4 rounded-xl shadow-medium bg-primary">
        <div className="flex items-center justify-between">
          <h3 className="text-[12px] text-[#7587A7] font-semibold">
            Monthly Revenue
          </h3>
          <span className="bg-[#7D5700]/30 text-[#F4BE5D] px-2 py-1 text-[10px] font-bold rounded-sm">
            +8.4%
          </span>
        </div>

        <div>
          <h1 className="text-2xl font-semibold text-white">EGP 2,465,000</h1>
          <span
            className={`flex items-center text-[#7587A7] text-[12px] font-bold gap-2`}
          >
            From 58 active leases
          </span>
        </div>
      </div>
    </div>
  );
}

export default DashboardKPICardGrid;
