import { useState } from "react";
import { Calendar, Circle, Download, Plus } from "lucide-react";
import AddPropertyModal from "../../../../components/shared/AddPropertyModal";
import DashboardKPICardGrid from "../components/DashboardKPICardGrid";
import GraphStatsGrid from "../components/GraphStatsGrid";
import RecentAddedDataGrid from "../components/RecentAddedDataGrid";
import {
  FadeInItem,
  StaggerContainer,
} from "../../../../components/shared/PageMotion";
import { useFetch } from "../../../../hooks/useFetch";
import { dashboardService } from "../../../../services/dashboardService";
import { ErrorState, LoadingState } from "../../../../components/shared/DataState";
import { useAuth } from "../../../../context/AuthContext";

const dateModes = {
  "30d": { label: "Last 30 Days", kpiDateMode: "Month", graphDateMode: "HalfYear" },
  "6m": { label: "Last 6 Months", kpiDateMode: "HalfYear", graphDateMode: "HalfYear" },
  "1y": { label: "Last Year", kpiDateMode: "Year", graphDateMode: "Year" },
  "2y": { label: "Last 2 Years", kpiDateMode: "TwoYears", graphDateMode: "TwoYears" },
};

function DashboardPage() {
  const { user } = useAuth();
  const [dateMode, setDateMode] = useState("30d");
  const [addModalOpen, setAddModalOpen] = useState(false);
  const mode = dateModes[dateMode];

  const {
    data: dashboard,
    loading,
    error,
    retry,
  } = useFetch(
    () => dashboardService.getDashboard({
      kpiDateMode: mode.kpiDateMode,
      graphDateMode: mode.graphDateMode,
    }),
    [dateMode],
  );

  const handleDownloadReport = () => {
    if (!dashboard) return;
    const blob = new Blob([JSON.stringify(dashboard, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "aqar-dashboard-report.json";
    link.click();
    URL.revokeObjectURL(url);
  };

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
                    Welcome back, {user?.name || "Admin"}
                  </h1>
                  <span className="text-[10px] font-bold bg-[#E7E8EB] rounded-full px-2 py-1 w-fit flex items-center gap-2">
                    <Circle size={10} fill="#10B981" color="#10B981" />
                    Live Cairo &amp; Alexandria Exchange — Active
                  </span>
                </div>

                <p className="text-[14px] text-subText">
                  Portfolio Operations &amp; High-Value Lease Governance Hub
                </p>
              </div>

              {/* RHS */}
              <div className="flex flex-col lg:items-end gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center bg-white px-4 py-3 rounded-lg text-[12px] font-semibold shadow-medium">
                    <Calendar size={20} />
                    <select
                      aria-label="Dashboard date range"
                      value={dateMode}
                      onChange={(e) => setDateMode(e.target.value)}
                      className="bg-transparent outline-none cursor-pointer"
                    >
                      {Object.entries(dateModes).map(([key, item]) => (
                        <option key={key} value={key}>{item.label}</option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={handleDownloadReport}
                    disabled={!dashboard}
                    className="flex items-center bg-white px-4 py-3 rounded-lg text-[12px] gap-2 font-semibold shadow-medium hover:bg-bgLight disabled:opacity-60"
                  >
                    <Download size={20} />
                    Download Report
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setAddModalOpen(true)}
                  className="flex items-center justify-center rounded-lg bg-[#7D5700] text-white text-[14px] font-semibold px-4 py-3 hover:bg-[#996B00]"
                >
                  <Plus size={20} />
                  Add New Property
                </button>
              </div>
            </header>
          </FadeInItem>

          {loading && <LoadingState message="Loading dashboard..." />}
          {error && <ErrorState message={error} onRetry={retry} />}
          {!loading && !error && dashboard && (
            <>
              {/* KPI Grid */}
              <FadeInItem>
                <DashboardKPICardGrid kpiStats={dashboard.kpiStats} />
              </FadeInItem>

              {/* Graph Stats Grid */}
              <FadeInItem>
                <GraphStatsGrid graphStats={dashboard} />
              </FadeInItem>

              {/* Recent Added Data Grid */}
              <FadeInItem>
                <RecentAddedDataGrid data={dashboard} />
              </FadeInItem>
            </>
          )}
        </main>

        <AddPropertyModal
          open={addModalOpen}
          onClose={() => setAddModalOpen(false)}
          onCreated={retry}
        />
      </div>
    </StaggerContainer>
  );
}

export default DashboardPage;
