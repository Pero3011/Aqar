import { FadeInItem, StaggerContainer } from "../../../../components/shared/PageMotion";
import { BadgeCheck, Calendar, Circle, Heart, SquarePen, Star, TrendingUp } from "lucide-react";
import ProfileKPICard from "./ProfileKPICard";

function ProfileKPICardGrid({ stats = {} }) {
  const favorites = stats.favorites ?? 0;
  const totalAppointments = stats.totalAppointments ?? 0;
  const confirmedAppointments = stats.confirmedAppointments ?? 0;
  const reviewsWritten = stats.reviewsWritten ?? 0;

  const cards = [
    {
      title: "Favorite Properties",
      value: favorites,
      description: "Prime Egyptian listings saved",
      footer: "Curated portfolio",
      icon: Heart,
      footerIcon: TrendingUp,
    },
    {
      title: "Viewing Appointments",
      value: totalAppointments,
      description: "Total scheduled viewings",
      footer: "Across all listings",
      footerRight: "All recorded",
      icon: Calendar,
    },
    {
      title: "Confirmed Tours",
      value: confirmedAppointments,
      description: "Confirmed viewings",
      footer: totalAppointments > 0
        ? ((confirmedAppointments / totalAppointments) * 100).toFixed(1) + "% Confirmed rate"
        : "No viewings yet",
      icon: BadgeCheck,
      footerIcon: Circle,
    },
    {
      title: "Reviews Written",
      value: reviewsWritten,
      description: "Verified landlord evaluations",
      footer: "No reviews API yet",
      icon: SquarePen,
      footerIcon: Star,
    },
  ];

  return (
    <StaggerContainer
      stagger={0.07}
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6"
    >
      {cards.map((card) => (
        <FadeInItem key={card.title} y={14} duration={0.4}>
          <ProfileKPICard {...card} />
        </FadeInItem>
      ))}
    </StaggerContainer>
  );
}

export default ProfileKPICardGrid;
