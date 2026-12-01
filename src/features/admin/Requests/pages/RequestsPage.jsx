import { Download } from "lucide-react";
import { useState } from "react";
import RequestsKPICardGrid from "../components/RequestsKPICardGrid";
import RequestsFilterBar from "../components/RequestsFilterBar";
import RequestsTable from "../components/RequestsTable";
import {
  FadeInItem,
  StaggerContainer,
} from "../../../../components/shared/PageMotion";

function RequestsPage() {
  const [autoAssign, setAutoAssign] = useState(true);

  return (
    <StaggerContainer>
      <div className="px-4 sm:px-8 py-6 flex flex-col gap-6">
        {/* Header */}
        <FadeInItem>
          <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* LHS */}
            <div>
              <span className="font-bold text-[10px] tracking-wider uppercase text-[#7D5700]">
                {"ADMIN PORTAL > GOVERNANCE > VIEWING REQUESTS"}
              </span>
              <h1 className="text-3xl sm:text-4xl font-semibold text-primary mt-1">
                Viewing Requests &amp; Tour Dispatch
              </h1>
              <p className="text-sm text-subText mt-1 max-w-2xl">
                Review, assign, and confirm client walkthrough appointments
                across Cairo, Giza, and Alexandria properties with automated
                concierge dispatching.
              </p>
            </div>

            {/* RHS */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                className="inline-flex items-center gap-2 bg-white border border-gray-200 hover:bg-neutral text-xs font-semibold text-primary px-4 py-2.5 rounded-xl shadow-2xs transition-colors"
              >
                <Download size={15} />
                <span>Export Schedule</span>
              </button>

              <div className="inline-flex items-center gap-3 bg-white border border-gray-200 px-3.5 py-2 rounded-xl shadow-2xs">
                <span className="text-xs font-semibold text-primary">
                  Auto-Assign Concierge
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={autoAssign}
                  aria-label="Toggle auto-assign concierge"
                  onClick={() => setAutoAssign((prev) => !prev)}
                  className={`relative w-10 h-5.5 rounded-full transition-colors p-0.5 ${
                    autoAssign ? "bg-[#F4BE5D]" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`block w-4.5 h-4.5 rounded-full transition-transform ${
                      autoAssign
                        ? "translate-x-4.5 bg-primary"
                        : "translate-x-0 bg-white"
                    }`}
                  />
                </button>
              </div>
            </div>
          </header>
        </FadeInItem>

        {/* KPI Cards */}
        <FadeInItem>
          <RequestsKPICardGrid />
        </FadeInItem>

        {/* Filter Bar */}
        <FadeInItem>
          <RequestsFilterBar />
        </FadeInItem>

        {/* Requests Table */}
        <FadeInItem>
          <RequestsTable />
        </FadeInItem>
      </div>
    </StaggerContainer>
  );
}

export default RequestsPage;
