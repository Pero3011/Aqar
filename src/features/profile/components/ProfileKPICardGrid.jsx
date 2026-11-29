import { BadgeCheck, Calendar, Circle, Heart, SquarePen, Star, TrendingUp } from "lucide-react";
import ProfileKPICard from "./ProfileKPICard";

const cards = [
  {
    title: "Favorite Properties",
    value: 6,
    description: "Prime Egyptian listings saved",
    footer: "Zamalek, New Cairo",
    icon: Heart,
    footerIcon: TrendingUp,
  },
  {
    title: "Viewing Appointments",
    value: 8,
    description: "Total scheduled viewings",
    footer: "Since Nov 2023",
    footerRight: "All recorded",
    icon: Calendar,
  },
  {
    title: "Confirmed Tours",
    value: 5,
    description: "Completed or locked in",
    footer: "62.5% Attendance rate",
    icon: BadgeCheck,
    footerIcon: Circle,
  },
  {
    title: "Reviews Written",
    value: 3,
    description: "Verified landlord evaluations",
    footer: "5.0 Star average",
    icon: SquarePen,
    footerIcon: Star,
  },
];

function ProfileKPICardGrid() {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {cards.map((card,index) => (
          <ProfileKPICard
            key={index}
            title={card.title}
            icon={card.icon}
            value={card.value}
            description={card.description}
            footer={card.footer}
            footerIcon={card.footerIcon}
            footerRight={card.footerRight}
          />
        ))}
      </div>
    );
}

export default ProfileKPICardGrid;