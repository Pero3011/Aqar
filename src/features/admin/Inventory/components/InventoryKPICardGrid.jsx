import { Building2, CircleDashed, Key, ShieldCheck } from "lucide-react";
import InventoryKPICard from "./InventoryKPICard";

function InventoryKPICardGrid({ properties = [] }) {
  const total = properties.length;
  const available = properties.filter((p) => p.status === "Available").length;
  const rented = properties.filter((p) => p.status === "Rented").length;
  const occupancyRate = total > 0 ? ((rented / total) * 100).toFixed(1) : "0.0";

  const cards = [
    {
      title: "Total Portfolio",
      value: total + " Units",
      icon: Building2,
      iconColor: "text-primary",
    },
    {
      title: "Active Available",
      value: available + " Units",
      dotColor: "bg-[#7D5700]",
      icon: Key,
      iconColor: "text-[#7D5700]",
    },
    {
      title: "Occupied / Rented",
      value: rented + " Units",
      dotColor: "bg-gray-500",
      icon: ShieldCheck,
      iconColor: "text-primary",
    },
    {
      title: "Occupancy Rate",
      value: occupancyRate + "%",
      icon: CircleDashed,
      iconColor: "text-primary",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card) => (
        <InventoryKPICard key={card.title} {...card} />
      ))}
    </div>
  );
}

export default InventoryKPICardGrid;
