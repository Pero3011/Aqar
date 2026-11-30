import { Calendar, Search } from "lucide-react";
import { useState } from "react";

const categories = [
  {
    title: "All Appointments",
    count: 8,
  },
  {
    title: "Confirmed",
    count: 5,
  },
  {
    title: "Pending",
    count: 2,
  },
  {
    title: "Cancelled",
    count: 1,
  },
];

const ActiveStyles = "bg-primary text-white";

function AppointmentsFilterBar() {
  const [isTarget, setIsTarget] = useState(0);
  return (
    <div className="bg-white rounded-xl p-4 flex flex-col gap-3 border border-gray-100 shadow-xs">
      {/* Top Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        {/* Categories */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-subText font-semibold">
          {categories.map((cat, index) => (
            <button
              key={cat.title}
              type="button"
              onClick={() => setIsTarget(index)}
              className={`px-3.5 py-2 rounded-lg whitespace-nowrap transition-colors ${
                isTarget === index
                  ? ActiveStyles
                  : "hover:bg-neutral hover:text-primary"
              }`}
            >
              {cat.title} ({cat.count})
            </button>
          ))}
        </div>

        {/* Date Sorting */}
        <div className="bg-bgLight text-primary text-xs font-semibold px-3 py-2 rounded-lg flex items-center justify-between sm:justify-start gap-1.5 w-full sm:w-fit shrink-0">
          <span className="text-subText">Date:</span>
          <select
            aria-label="Sort appointments by date"
            className="bg-transparent outline-none cursor-pointer"
          >
            <option value="upcoming">Upcoming First</option>
            <option value="oldest">Upcoming Last</option>
          </select>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-2.5">
        {/* Search bar */}
        <div className="flex items-center gap-2 md:col-span-8 bg-bgLight px-3.5 py-2.5 rounded-lg">
          <Search size={18} className="text-subText shrink-0" />
          <input
            type="text"
            placeholder="Search by property, neighborhood, reference ID..."
            className="w-full bg-transparent outline-none text-sm"
          />
        </div>

        {/* Filter by Date Range */}
        <div className="flex items-center gap-2 md:col-span-4 bg-bgLight px-3.5 py-2.5 rounded-lg">
          <Calendar size={18} className="text-subText shrink-0" />
          <input
            type="text"
            placeholder="Filter by date range..."
            className="w-full bg-transparent outline-none text-sm"
          />
        </div>
      </div>
    </div>
  );
}

export default AppointmentsFilterBar;
