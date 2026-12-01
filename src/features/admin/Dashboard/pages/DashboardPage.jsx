import { Calendar, Circle, Download, Plus } from "lucide-react";
import DashboardKPICardGrid from "../components/DashboardKPICardGrid";
import GraphStatsGrid from "../components/GraphStatsGrid";
import RecentAddedDataGrid from "../components/RecentAddedDataGrid";
import {
  FadeInItem,
  StaggerContainer,
} from "../../../../components/shared/PageMotion";

function DashboardPage() {
  return (
    <StaggerContainer stagger={0.1}>
      <div className="min-h-screen flex flex-col">
        {/* Main Body */}
        <main className="flex flex-col gap-6 p-4 sm:p-6 flex-1 bg-neutral">
          {/* Heading */}
          <FadeInItem>
            <header className="grid grid-cols-1 gap-5 md:grid-cols-2 items-center">
              {/* LHS */}
              <div className="flex flex-col gap-2">
                <div>
                  <h1 className="text-4xl mb-2 font-semibold">
                    Welcome back, Pierre
                  </h1>
                  <span className="text-[10px] font-bold bg-[#E7E8EB] rounded-full px-2 py-1 w-fit flex items-center gap-2">
                    <Circle size={10} fill="#10B981" color="#10B981" />
                    Live Cairo & Alexandria Exchange • Active
                  </span>
                </div>

                <p className="text-[14px] text-subText">
                  Portfolio Operations & High-Value Lease Governance Hub
                </p>
              </div>

              {/* RHS */}
              <div className="flex flex-col lg:items-end gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center bg-white px-4 py-3 rounded-lg text-[12px] font-semibold shadow-medium ">
                    <Calendar size={20} />
                    <select name="" id="">
                      <option value="">Last 30 Days</option>
                      <option value="">Last 6 Months</option>
                      <option value="">Last year</option>
                      <option value="">Last 2 years</option>
                    </select>
                  </div>

                  <button className="flex items-center bg-white px-4 py-3 rounded-lg text-[12px] gap-2 font-semibold shadow-medium hover:bg-bgLight">
                    <Download size={20} />
                    Download Report
                  </button>
                </div>

                <button className="flex items-center justify-center rounded-lg bg-[#7D5700] text-white text-[14px] font-semibold px-4 py-3 hover:bg-[#996B00]">
                  <Plus size={20} />
                  Add New Property
                </button>
              </div>
            </header>
          </FadeInItem>

          {/* KPI Grid */}
          <FadeInItem>
            <DashboardKPICardGrid />
          </FadeInItem>

          {/* Graph Stats Grid */}
          <FadeInItem>
            <GraphStatsGrid />
          </FadeInItem>

          {/* Recent Added Data Grid */}
          <FadeInItem>
            <RecentAddedDataGrid />
          </FadeInItem>
        </main>
      </div>
    </StaggerContainer>
  );
}

export default DashboardPage;
