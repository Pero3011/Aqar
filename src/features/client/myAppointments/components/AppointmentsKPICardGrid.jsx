import { FadeInItem, StaggerContainer } from "../../../../components/shared/PageMotion";
import AppointmentsKPICard from "./AppointmentsKPICard";
import { CalendarSync, BadgeCheck, Hourglass, CalendarX2 } from "lucide-react";

function AppointmentsKPICardGrid({ stats }) {
  const cards = [
    { title: "All Requests", value: stats?.total ?? 0, icon: CalendarSync, textColor: "text-[#000000]", bgColor: "bg-[#EDEEF1]" },
    { title: "Confirmed", value: stats?.confirmed ?? 0, icon: BadgeCheck, textColor: "text-[#047857]", bgColor: "bg-[#ECFDF5]" },
    { title: "Pending", value: stats?.pending ?? 0, icon: Hourglass, textColor: "text-[#D97706]", bgColor: "bg-[#FFFBEB]" },
    { title: "Cancelled", value: stats?.cancelled ?? 0, icon: CalendarX2, textColor: "text-[#DC2626]", bgColor: "bg-[#FEF2F2]" },
  ];

  return (
    <StaggerContainer stagger={0.07} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
      {cards.map((card) => (
        <FadeInItem key={card.title} y={14} duration={0.4}>
          <AppointmentsKPICard {...card} />
        </FadeInItem>
      ))}
    </StaggerContainer>
  );
}

export default AppointmentsKPICardGrid;
