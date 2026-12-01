import { Building2, CircleDashed, Key, ShieldCheck } from "lucide-react";
import InventoryKPICard from "./InventoryKPICard";

const cards = [
  {
    title: "Total Portfolio",
    value: "142 Units",
    icon: Building2,
    iconColor: "text-primary",
  },
  {
    title: "Active Available",
    value: "84 Units",
    dotColor: "bg-[#7D5700]",
    icon: Key,
    iconColor: "text-[#7D5700]",
  },
  {
    title: "Occupied / Rented",
    value: "58 Units",
    dotColor: "bg-gray-500",
    icon: ShieldCheck,
    iconColor: "text-primary",
  },
  {
    title: "Occupancy Rate",
    value: "40.8%",
    icon: CircleDashed,
    iconColor: "text-primary",
  },
];

function InventoryKPICardGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card) => (
        <InventoryKPICard key={card.title} {...card} />
      ))}
    </div>
  );
}

export default InventoryKPICardGrid;
