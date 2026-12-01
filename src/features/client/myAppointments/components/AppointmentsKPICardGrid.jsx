import { FadeInItem, StaggerContainer } from "../../../../components/shared/PageMotion";
import AppointmentsKPICard from "./AppointmentsKPICard";
import { CalendarSync, BadgeCheck, Hourglass, CalendarX2 } from "lucide-react";

const cards = [
  {
    title: "All Requests",
    value: 8,
    icon: CalendarSync,
    textColor: "text-[#000000]",
    bgColor: "bg-[#EDEEF1]",
  },
  {
    title: "Confirmed",
    value: 5,
    icon: BadgeCheck,
    textColor: "text-[#047857]",
    bgColor: "bg-[#ECFDF5]",
  },
  {
    title: "Pending",
    value: 2,
    icon: Hourglass,
    textColor: "text-[#D97706]",
    bgColor: "bg-[#FFFBEB]",
  },
  {
    title: "Cancelled",
    value: 1,
    icon: CalendarX2,
    textColor: "text-[#DC2626]",
    bgColor: "bg-[#FEF2F2]",
  },
];

function AppointmentsKPICardGrid() {
  return (
    <StaggerContainer
      stagger={0.07}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2"
    >
      {cards.map((card) => (
        <FadeInItem key={card.title} y={14} duration={0.4}>
          <AppointmentsKPICard {...card} />
        </FadeInItem>
      ))}
    </StaggerContainer>
  );
}

export default AppointmentsKPICardGrid;
