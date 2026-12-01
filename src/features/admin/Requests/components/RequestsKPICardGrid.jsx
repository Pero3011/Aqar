import {
  Calendar,
  CalendarCheck,
  CalendarClock,
  CalendarX2,
  CheckCircle2,
  Clock,
  RotateCcw,
  TrendingUp,
} from "lucide-react";
import RequestsKPICard from "./RequestsKPICard";

const cards = [
  {
    title: "Total Active Queue",
    value: 14,
    subValue: "/ 68 YTD",
    footer: "+18% from last week",
    footerIcon: TrendingUp,
    footerColor: "text-emerald-700",
    icon: Calendar,
    iconBg: "bg-bgLight",
    iconColor: "text-primary",
    highlight: false,
  },
  {
    title: "Needs Action",
    value: 8,
    subValue: "Pending Review",
    footer: "<24h Response SLA",
    footerIcon: Clock,
    footerColor: "text-subText",
    icon: CalendarClock,
    iconBg: "bg-amber-50",
    iconColor: "text-[#7D5700]",
    highlight: true,
  },
  {
    title: "Confirmed & Dispatched",
    value: 52,
    subValue: "Scheduled",
    footer: "94% Attendance Rate",
    footerIcon: CheckCircle2,
    footerColor: "text-emerald-700",
    icon: CalendarCheck,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-700",
    highlight: false,
  },
  {
    title: "Rejected & Cancelled",
    value: 8,
    subValue: "Archived",
    footer: "Capacity re-allocated",
    footerIcon: RotateCcw,
    footerColor: "text-subText",
    icon: CalendarX2,
    iconBg: "bg-bgLight",
    iconColor: "text-primary",
    highlight: false,
  },
];

function RequestsKPICardGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card) => (
        <RequestsKPICard key={card.title} {...card} />
      ))}
    </div>
  );
}

export default RequestsKPICardGrid;
