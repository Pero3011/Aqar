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

function RequestsKPICardGrid({ requests = [] }) {
  const list = requests || [];
  const total = list.length;
  const pending = list.filter((r) => r.status === "Pending Review").length;
  const confirmed = list.filter((r) => r.status === "Confirmed").length;
  const cancelled = list.filter((r) => r.status === "Cancelled").length;
  const activeQueue = pending + confirmed;

  const cards = [
    {
      title: "Total Active Queue",
      value: activeQueue,
      subValue: `/ ${total} Total`,
      footer: "Pending + confirmed viewings",
      footerIcon: TrendingUp,
      footerColor: "text-emerald-700",
      icon: Calendar,
      iconBg: "bg-bgLight",
      iconColor: "text-primary",
      highlight: false,
    },
    {
      title: "Needs Action",
      value: pending,
      subValue: "Pending Review",
      footer: "Awaiting admin confirmation",
      footerIcon: Clock,
      footerColor: "text-subText",
      icon: CalendarClock,
      iconBg: "bg-amber-50",
      iconColor: "text-[#7D5700]",
      highlight: true,
    },
    {
      title: "Confirmed & Dispatched",
      value: confirmed,
      subValue: "Scheduled",
      footer: "Viewing slots confirmed",
      footerIcon: CheckCircle2,
      footerColor: "text-emerald-700",
      icon: CalendarCheck,
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-700",
      highlight: false,
    },
    {
      title: "Rejected & Cancelled",
      value: cancelled,
      subValue: "Archived",
      footer: "Slot released back to inventory",
      footerIcon: RotateCcw,
      footerColor: "text-subText",
      icon: CalendarX2,
      iconBg: "bg-bgLight",
      iconColor: "text-primary",
      highlight: false,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card) => (
        <RequestsKPICard key={card.title} {...card} />
      ))}
    </div>
  );
}

export default RequestsKPICardGrid;
