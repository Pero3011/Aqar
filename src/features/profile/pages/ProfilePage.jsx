import { FadeInItem, StaggerContainer } from "../../../components/shared/PageMotion";
import AppointmentAnalytics from "../components/AppointmentAnalytics";
import EditProfileDetails from "../components/EditProfileDetails";
import ProfileDetails from "../components/ProfileDetails";
import ProfileKPICardGrid from "../components/ProfileKPICardGrid";

function ProfilePage() {
  return (
    <StaggerContainer
      stagger={0.1}
      className="max-w-7xl mx-auto flex flex-col gap-8 py-8 px-4 sm:px-6 lg:px-8"
    >
      {/* Heading */}
      <FadeInItem as="header" className="flex flex-col gap-1">
        <span className="text-sm text-subText">
          {"Portal > My Account > Profile & Activity"}
        </span>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-semibold text-2xl sm:text-[32px] text-primary">
            Client Account Overview
          </h1>
          <span className="inline-flex items-center gap-2 uppercase text-[10px] tracking-wider font-bold text-subText bg-white border border-gray-200 rounded-full px-3 py-1.5 shadow-2xs">
            <span className="block w-2 h-2 bg-secondary rounded-full" />
            AQAR PREMIER CONCIERGE TIER
          </span>
        </div>
      </FadeInItem>

      {/* Profile KPI Cards */}
      <FadeInItem>
        <ProfileKPICardGrid />
      </FadeInItem>

      {/* Profile Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LHS read-only Data */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <FadeInItem>
            <ProfileDetails />
          </FadeInItem>
          <FadeInItem>
            <AppointmentAnalytics />
          </FadeInItem>
        </div>

        {/* RHS Edit Profile Details */}
        <FadeInItem className="lg:col-span-8">
          <EditProfileDetails />
        </FadeInItem>
      </div>
    </StaggerContainer>
  );
}

export default ProfilePage;
