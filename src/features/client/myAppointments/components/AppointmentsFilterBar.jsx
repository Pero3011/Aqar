import { useMemo, useState } from "react";
import { Calendar, Search } from "lucide-react";

const categories = [
  { key: "all", title: "All Appointments" },
  { key: "confirmed", title: "Confirmed" },
  { key: "pending", title: "Pending" },
  { key: "cancelled", title: "Cancelled" },
];

const ActiveStyles = "bg-primary text-white";

function AppointmentsFilterBar({ appointments, filters, onChange }) {
  const counts = useMemo(() => {
    const list = appointments || [];
    return {
      all: list.length,
      confirmed: list.filter((a) => a.statusKey === "confirmed").length,
      pending: list.filter((a) => a.statusKey === "pending").length,
      cancelled: list.filter((a) => a.statusKey === "cancelled").length,
    };
  }, [appointments]);

  return (
    <div className="bg-white rounded-xl p-4 flex flex-col gap-3 border border-gray-100 shadow-xs">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-subText font-semibold">
          {categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => onChange({ ...filters, status: cat.key })}
              className={"px-3.5 py-2 rounded-lg whitespace-nowrap transition-colors " + (filters.status === cat.key ? ActiveStyles : "hover:bg-neutral hover:text-primary")}
            >
              {cat.title} ({counts[cat.key] || 0})
            </button>
          ))}
        </div>

        <div className="bg-bgLight text-primary text-xs font-semibold px-3 py-2 rounded-lg flex items-center justify-between sm:justify-start gap-1.5 w-full sm:w-fit shrink-0">
          <span className="text-subText">Date:</span>
          <select
            aria-label="Sort appointments by date"
            className="bg-transparent outline-none cursor-pointer"
            value={filters.sort}
            onChange={(e) => onChange({ ...filters, sort: e.target.value })}
          >
            <option value="upcoming">Upcoming First</option>
            <option value="oldest">Upcoming Last</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-2.5">
        <div className="flex items-center gap-2 md:col-span-8 bg-bgLight px-3.5 py-2.5 rounded-lg">
          <Search size={18} className="text-subText shrink-0" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
            placeholder="Search by property, neighborhood, reference ID..."
            className="w-full bg-transparent outline-none text-sm"
          />
        </div>

        <div className="flex items-center gap-2 md:col-span-4 bg-bgLight px-3.5 py-2.5 rounded-lg">
          <Calendar size={18} className="text-subText shrink-0" />
          <input
            type="date"
            value={filters.date}
            onChange={(e) => onChange({ ...filters, date: e.target.value })}
            className="w-full bg-transparent outline-none text-sm text-subText"
          />
        </div>
      </div>
    </div>
  );
}

export default AppointmentsFilterBar;
