import { ArrowUpDown, Search } from "lucide-react";

const districts = ["All Districts", "Cairo", "Giza", "Alexandria"];

function FavouritesFilterBar({
  search,
  onSearchChange,
  activeDistrict,
  onDistrictChange,
  sortBy,
  onSortChange,
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-xs p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
      {/* Search Input */}
      <div className="flex items-center gap-2.5 bg-bgLight px-4 py-2.5 rounded-xl w-full lg:w-96">
        <Search size={16} className="text-subText shrink-0" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search within saved listings (e.g. Nile, Maadi, Duplex)..."
          className="w-full bg-transparent outline-none text-xs sm:text-sm text-primary placeholder:text-subText"
        />
      </div>

      {/* District Pills + Sort */}
      <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {districts.map((district) => {
            const isActive = activeDistrict === district;
            return (
              <button
                key={district}
                type="button"
                onClick={() => onDistrictChange(district)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-primary text-white"
                    : "bg-bgLight text-subText hover:text-primary"
                }`}
              >
                {district}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 bg-bgLight px-3.5 py-2 rounded-xl text-xs font-semibold text-primary">
          <ArrowUpDown size={14} className="text-subText shrink-0" />
          <select
            aria-label="Sort saved listings"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="bg-transparent outline-none cursor-pointer"
          >
            <option value="newest">Date Saved (Newest)</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default FavouritesFilterBar;
