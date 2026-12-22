import { Calendar, Search } from "lucide-react";

export const defaultRequestFilters = {
  tab: "All Requests",
  search: "",
  city: "all",
  sort: "earliest",
};

function RequestsFilterBar({ requests = [], filters, onChange }) {
  const active = filters || defaultRequestFilters;
  const list = requests || [];
  const update = (field) => (e) => {
    onChange?.({ ...active, [field]: e.target.value });
  };

  const pending = list.filter((r) => r.status === "Pending Review").length;
  const confirmed = list.filter((r) => r.status === "Confirmed").length;
  const cancelled = list.filter((r) => r.status === "Cancelled").length;

  const tabs = [
    { label: "All Requests", count: list.length },
    { label: "Pending Review", count: pending, dotColor: "bg-[#7D5700]" },
    { label: "Confirmed", count: confirmed },
    { label: "Rejected / Cancelled", count: cancelled },
  ];

  const cities = [...new Set(list.map((r) => r.city).filter(Boolean))].sort();

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-medium p-4 flex flex-col gap-3">
      {/* Top Row: Status Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {tabs.map((tab) => {
            const isActive = active.tab === tab.label;
            return (
              <button
                key={tab.label}
                type="button"
                onClick={() => onChange?.({ ...active, tab: tab.label })}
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

        <div className="text-xs font-semibold text-subText shrink-0">
          {list.length} total viewing requests
        </div>
      </div>

      {/* Bottom Row: Search + Dropdowns */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
        <div className="md:col-span-5 flex items-center gap-2.5 bg-bgLight px-3.5 py-2.5 rounded-xl">
          <Search size={16} className="text-subText shrink-0" />
          <input
            type="text"
            value={active.search}
            onChange={update("search")}
            placeholder="Search by client name, email, property, or Ref #..."
            className="w-full bg-transparent outline-none text-xs sm:text-sm text-primary placeholder:text-subText"
          />
        </div>

        <div className="md:col-span-2">
          <select
            aria-label="Filter by city"
            value={active.city}
            onChange={update("city")}
            className="w-full bg-bgLight text-primary text-xs font-semibold px-3.5 py-2.5 rounded-xl outline-none cursor-pointer h-full"
          >
            <option value="all">All Cities</option>
            {cities.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3 flex items-center gap-2 bg-bgLight px-3.5 py-2.5 rounded-xl text-xs font-semibold text-primary">
          <Calendar size={15} className="text-[#7D5700] shrink-0" />
          <span className="truncate">All Scheduled Slots</span>
        </div>

        <div className="md:col-span-2">
          <select
            aria-label="Sort by slot"
            value={active.sort}
            onChange={update("sort")}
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
