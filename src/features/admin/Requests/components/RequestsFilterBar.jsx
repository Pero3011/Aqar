import { Calendar, Search, Zap } from "lucide-react";
import { useState } from "react";

const tabs = [
  { label: "All Requests", count: 14 },
  { label: "Pending Review", count: 8, dotColor: "bg-[#7D5700]" },
  { label: "Confirmed", count: 4 },
  { label: "Rejected / Cancelled", count: 2 },
];

function RequestsFilterBar() {
  const [activeTab, setActiveTab] = useState("All Requests");
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("all");
  const [sort, setSort] = useState("earliest");

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-medium p-4 flex flex-col gap-3">
      {/* Top Row: Status Tabs + SLA */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.label;
            return (
              <button
                key={tab.label}
                type="button"
                onClick={() => setActiveTab(tab.label)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-primary text-white"
                    : "bg-bgLight text-subText hover:text-primary"
                }`}
              >
                {tab.dotColor && (
                  <span className={`w-1.5 h-1.5 rounded-full ${tab.dotColor}`} />
                )}
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-white text-primary"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center gap-1.5 text-xs text-subText shrink-0">
          <Zap size={14} className="text-[#7D5700]" />
          <span>Average SLA turnaround:</span>
          <span className="font-bold text-primary">3.2 hours</span>
        </div>
      </div>

      {/* Bottom Row: Search + Dropdowns */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
        <div className="md:col-span-5 flex items-center gap-2.5 bg-bgLight px-3.5 py-2.5 rounded-xl">
          <Search size={16} className="text-subText shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by client name, email, property, or Ref #..."
            className="w-full bg-transparent outline-none text-xs sm:text-sm text-primary placeholder:text-subText"
          />
        </div>

        <div className="md:col-span-2">
          <select
            aria-label="Filter by city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full bg-bgLight text-primary text-xs font-semibold px-3.5 py-2.5 rounded-xl outline-none cursor-pointer h-full"
          >
            <option value="all">All Cities</option>
            <option value="cairo">Cairo</option>
            <option value="giza">Giza</option>
            <option value="alexandria">Alexandria</option>
          </select>
        </div>

        <div className="md:col-span-3 flex items-center gap-2 bg-bgLight px-3.5 py-2.5 rounded-xl text-xs font-semibold text-primary">
          <Calendar size={15} className="text-[#7D5700] shrink-0" />
          <span className="truncate">This Week: Feb 17 – Feb 23</span>
        </div>

        <div className="md:col-span-2">
          <select
            aria-label="Sort by slot"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-full bg-bgLight text-primary text-xs font-semibold px-3.5 py-2.5 rounded-xl outline-none cursor-pointer h-full"
          >
            <option value="earliest">Slot: Earliest First</option>
            <option value="latest">Slot: Latest First</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default RequestsFilterBar;
