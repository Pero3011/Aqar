import { Circle, Earth, MapPin } from "lucide-react";
import { useState } from "react";
import {
  FadeInItem,
  StaggerContainer,
} from "../../../../components/shared/PageMotion";
import Pagination from "../../../../components/shared/Pagination";
import AppointmentsKPICardGrid from "../components/AppointmentsKPICardGrid";
import AppointmentsFilterBar from "../components/AppointmentsFilterBar";
import AppointmentsCardsGrid from "../components/AppointmentsCardsGrid";

function AppointmentsPage() {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <StaggerContainer
      stagger={0.1}
      className="max-w-7xl m-auto flex flex-col gap-6"
    >
      {/* Path */}
      <FadeInItem>
        <span className="text-[12px]">{`Portal > My Account > My Viewing Appointments`}</span>
      </FadeInItem>

      {/* Heading */}
      <FadeInItem as="header" className="xl:flex items-end justify-between">
        {/* Left Hand Side */}
        <div>
          <span className="bg-[#7D5700]/10 text-[#7D5700] text-[10px] flex items-center gap-2 w-fit px-2.5 py-1 rounded-full uppercase font-bold">
            <Circle fill="#7D5700" size={8} />
            Private Walkthrough concierge
          </span>
          <h1 className="text-[32px] font-semibold">My Viewing Appointments</h1>
          <p className="text-subText text-[14px]">
            Track, manage, and review your scheduled private walkthroughs across
            Cairo, Giza, and Alexandria premier developments.
          </p>
        </div>

        {/* Right Hand Side */}
        <div className="flex mt-6 items-center gap-2">
          <button
            type="button"
            className="flex items-center gap-1 px-4 py-2.5 rounded-lg bg-primary text-white text-[16px]"
          >
            <MapPin size={14} />
            Book New Viewing
          </button>
          <button
            type="button"
            className="flex items-center gap-1 px-4 py-2.5 rounded-lg bg-[#E7E8EB] text-primary text-[16px]"
          >
            <Earth size={14} />
            Browse Catalog
          </button>
        </div>
      </FadeInItem>

      {/* Appointments KPIs */}
      <FadeInItem>
        <AppointmentsKPICardGrid />
      </FadeInItem>

      {/* Filter Bar */}
      <FadeInItem>
        <AppointmentsFilterBar />
      </FadeInItem>

      {/* Cards Grid */}
      <FadeInItem>
        <AppointmentsCardsGrid />
      </FadeInItem>

      {/* Pagination */}
      <FadeInItem className="rounded-2xl overflow-hidden border border-gray-100 shadow-xs">
        <Pagination
          currentPage={currentPage}
          totalItems={8}
          perPage={6}
          itemLabel="viewing appointments"
          onPageChange={setCurrentPage}
        />
      </FadeInItem>
    </StaggerContainer>
  );
}

export default AppointmentsPage;
