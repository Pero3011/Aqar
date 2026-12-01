import { Banknote, RotateCcw, Search } from "lucide-react";
import { useState } from "react";

const selectStyles =
  "bg-bgLight text-primary text-xs font-semibold px-3.5 py-2.5 rounded-xl outline-none cursor-pointer w-full sm:w-auto";

const initialFilters = {
  search: "",
  status: "all",
  city: "all",
  neighborhood: "all",
  bedrooms: "any",
  priceRange: "15k-100k+",
};

function InventoryFilterBar() {
  const [filters, setFilters] = useState(initialFilters);

  const handleChange = (field) => (e) => {
    setFilters((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleReset = () => {
    setFilters(initialFilters);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-medium p-4 flex flex-col lg:flex-row lg:items-center gap-3">
      {/* Search Input */}
      <div className="flex items-center gap-2.5 bg-bgLight px-4 py-2.5 rounded-xl w-full lg:w-72 xl:w-80 shrink-0">
        <Search size={18} className="text-subText shrink-0" />
        <input
          type="text"
          value={filters.search}
          onChange={handleChange("search")}
          placeholder="Search properties by Title, City, Neighborhood..."
          className="w-full bg-transparent outline-none text-sm text-primary placeholder:text-subText"
        />
      </div>

      {/* Filter Controls */}
      <div className="grid grid-cols-1 sm:flex flex-wrap items-center gap-2.5 flex-1">
        <select
          aria-label="Filter by status"
          value={filters.status}
          onChange={handleChange("status")}
          className={selectStyles}
        >
          <option value="all">Status: All (142)</option>
          <option value="available">Available (84)</option>
          <option value="rented">Occupied / Rented (58)</option>
        </select>

        <select
          aria-label="Filter by city"
          value={filters.city}
          onChange={handleChange("city")}
          className={selectStyles}
        >
          <option value="all">All Cities (Cairo, Giza, Alex)</option>
          <option value="cairo">Cairo</option>
          <option value="giza">Giza</option>
          <option value="alexandria">Alexandria</option>
        </select>

        <select
          aria-label="Filter by neighborhood"
          value={filters.neighborhood}
          onChange={handleChange("neighborhood")}
          className={selectStyles}
        >
          <option value="all">All Neighborhoods</option>
          <option value="new-cairo">New Cairo</option>
          <option value="zamalek">Zamalek</option>
          <option value="maadi">Maadi</option>
          <option value="sheikh-zayed">Sheikh Zayed</option>
          <option value="gleem">Gleem</option>
        </select>

        <select
          aria-label="Filter by bedrooms"
          value={filters.bedrooms}
          onChange={handleChange("bedrooms")}
          className={selectStyles}
        >
          <option value="any">Any Bedrooms</option>
          <option value="1">1 Bedroom</option>
          <option value="2">2 Bedrooms</option>
          <option value="3">3 Bedrooms</option>
          <option value="4+">4+ Bedrooms</option>
        </select>

        <div className="flex items-center gap-2 bg-bgLight px-3.5 py-2.5 rounded-xl text-xs font-semibold text-primary w-full sm:w-auto">
          <Banknote size={16} className="text-[#7D5700] shrink-0" />
          <select
            aria-label="Filter by price range"
            value={filters.priceRange}
            onChange={handleChange("priceRange")}
            className="bg-transparent outline-none cursor-pointer w-full sm:w-auto"
          >
            <option value="15k-100k+">EGP 15k – 100k+</option>
            <option value="15k-30k">EGP 15k – 30k</option>
            <option value="30k-60k">EGP 30k – 60k</option>
            <option value="60k+">EGP 60k+</option>
          </select>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center justify-center sm:justify-start gap-1.5 px-2.5 py-2 text-xs font-bold text-[#7D5700] hover:underline w-full sm:w-auto"
        >
          <RotateCcw size={14} />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
}

export default InventoryFilterBar;
