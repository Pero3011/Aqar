import { useEffect, useState } from "react";
import { ChevronDown, Search, SlidersHorizontal } from "lucide-react";

const cities = [
  "All Cities",
  "Cairo",
  "Giza",
  "Alexandria",
  "New Cairo",
  "6th of October",
];

const neighborhoods = [
  "All Neighborhoods",
  "Zamalek",
  "Maadi",
  "Sheikh Zayed",
  "5th Settlement",
  "Heliopolis",
];

const bedroomOptions = ["Any", "1 Bed", "2 Beds", "3 Beds", "4+ Beds"];

const selectClass =
  "w-full cursor-pointer appearance-none rounded-lg bg-[#F2F3F6] py-2.5 pl-3.5 pr-8 text-[14px] text-[#191C1E] outline-none transition-colors hover:bg-[#E7E8EB] focus:bg-white";

const rangeInputClass =
  "pointer-events-none absolute inset-0 h-full w-full appearance-none bg-transparent outline-none [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-3.5 [&::-moz-range-thumb]:w-3.5 [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-[#0B1F3A] [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-[#0B1F3A]";

const DEFAULTS = {
  keyword: "",
  city: "All Cities",
  neighborhood: "All Neighborhoods",
  minPrice: 0,
  maxPrice: 100000,
  bedrooms: [],
};

function Filter({ initialFilters = DEFAULTS, onApply, onReset }) {
  // --- Filter state (frontend-only filtering) -------------------------------
  const [keyword, setKeyword] = useState(initialFilters.keyword ?? "");
  const [city, setCity] = useState(initialFilters.city ?? "All Cities");
  const [neighborhood, setNeighborhood] = useState(initialFilters.neighborhood ?? "All Neighborhoods");
  const [minPrice, setMinPrice] = useState(initialFilters.minPrice ?? 0);
  const [maxPrice, setMaxPrice] = useState(initialFilters.maxPrice ?? 100000);
  const [selectedBedrooms, setSelectedBedrooms] = useState(initialFilters.bedrooms ?? []);

  // Keep local inputs in sync when parent resets/applies from elsewhere (hero search).
  useEffect(() => {
    setKeyword(initialFilters.keyword ?? "");
    setCity(initialFilters.city ?? "All Cities");
    setNeighborhood(initialFilters.neighborhood ?? "All Neighborhoods");
    setMinPrice(initialFilters.minPrice ?? 0);
    setMaxPrice(initialFilters.maxPrice ?? 100000);
    setSelectedBedrooms(initialFilters.bedrooms ?? []);
  }, [initialFilters]);

  const toggleBedroom = (option) => {
    setSelectedBedrooms((current) => {
      if (option === "Any") return [];
      const isAlreadySelected = current.includes(option);
      if (isAlreadySelected) return current.filter((bedroom) => bedroom !== option);
      return [...current, option];
    });
  };

  const handleKeywordChange = (event) => setKeyword(event.target.value);
  const handleCityChange = (event) => setCity(event.target.value);
  const handleNeighborhoodChange = (event) => setNeighborhood(event.target.value);

  const handleMinPriceChange = (event) => {
    const nextMinPrice = Number(event.target.value);
    const highestAllowedMin = maxPrice - 1000;
    setMinPrice(Math.min(nextMinPrice, highestAllowedMin));
  };

  const handleMaxPriceChange = (event) => {
    const nextMaxPrice = Number(event.target.value);
    const lowestAllowedMax = minPrice + 1000;
    setMaxPrice(Math.max(nextMaxPrice, lowestAllowedMax));
  };

  const buildFilters = () => ({
    keyword: keyword.trim(),
    city,
    neighborhood,
    minPrice,
    maxPrice,
    bedrooms: selectedBedrooms,
  });

  const applyFilters = () => {
    onApply?.(buildFilters());
  };

  const resetFilters = () => {
    setKeyword(DEFAULTS.keyword);
    setCity(DEFAULTS.city);
    setNeighborhood(DEFAULTS.neighborhood);
    setMinPrice(DEFAULTS.minPrice);
    setMaxPrice(DEFAULTS.maxPrice);
    setSelectedBedrooms(DEFAULTS.bedrooms);
    onReset?.();
  };

  const minTrackPercent = minPrice / 1000;
  const maxTrackPercent = 100 - maxPrice / 1000;

  return (
    <section className="sticky top-0 z-40 -mx-8 w-[calc(100%+4rem)] bg-white py-4 shadow-sm sm:-mx-6 sm:w-[calc(100%+3rem)] lg:-mx-8 lg:w-[calc(100%+4rem)]">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 md:px-12">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:items-center">
          <div className="relative lg:col-span-3">
            <Search
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#75777E]"
            />
            <input
              type="search"
              value={keyword}
              onChange={handleKeywordChange}
              placeholder="Search by title or landmark..."
              className="w-full rounded-lg bg-bgLight py-2.5 pl-10 pr-3 text-[14px] text-[#191C1E] outline-none placeholder:text-[#75777E] transition-colors focus:bg-white"
            />
          </div>

          <div className="relative lg:col-span-2">
            <select value={city} onChange={handleCityChange} className={selectClass}>
              {cities.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown size={20} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#75777E]" />
          </div>

          <div className="relative lg:col-span-2">
            <select value={neighborhood} onChange={handleNeighborhoodChange} className={selectClass}>
              {neighborhoods.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown size={20} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#75777E]" />
          </div>

          <div className="flex flex-col justify-center rounded-lg bg-bgLight px-3.5 py-1.5 lg:col-span-3">
            <div className="mb-1 flex items-center justify-between text-[10px] font-bold text-subText">
              <span>Price: EGP {minPrice.toLocaleString()}</span>
              <span className="font-semibold text-secondary">EGP {maxPrice.toLocaleString()}</span>
            </div>
            <div className="relative h-4">
              <div className="absolute top-1/2 h-1.5 w-full -translate-y-1/2 rounded-full bg-[#E1E2E5]" />
              <div
                className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-secondary"
                style={{ left: minTrackPercent + "%", right: maxTrackPercent + "%" }}
              />
              <input aria-label="Minimum price" type="range" min={0} max={100000} step={1000} value={minPrice} onChange={handleMinPriceChange} className={rangeInputClass} />
              <input aria-label="Maximum price" type="range" min={0} max={100000} step={1000} value={maxPrice} onChange={handleMaxPriceChange} className={rangeInputClass + " z-10"} />
            </div>
          </div>

          <div className="flex items-center gap-2 lg:col-span-2">
            <button type="button" onClick={applyFilters} className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-2.5 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-[#000615]">
              <SlidersHorizontal size={18} />
              <span>Apply</span>
            </button>
            <button type="button" onClick={resetFilters} className="rounded-lg bg-[#E7E8EB] px-3 py-2.5 text-[14px] font-semibold text-subText transition-colors hover:bg-[#D9DADD]">
              Reset
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="mr-1 text-[12px] font-semibold text-subText">Bedrooms:</span>
          {bedroomOptions.map((option) => {
            let isSelected = selectedBedrooms.includes(option);
            if (option === "Any") isSelected = selectedBedrooms.length === 0;
            return (
              <button
                key={option}
                type="button"
                onClick={() => toggleBedroom(option)}
                className={"flex items-center gap-1 rounded-full px-3.5 py-1 text-[12px] font-semibold transition-all " + (isSelected ? "bg-[#000615] text-white shadow-sm" : "bg-bgLight text-subText hover:bg-[#E7E8EB]")}
              >
                {isSelected && <span className="h-1.5 w-1.5 rounded-full bg-[#FFDEAB]" />}
                {option}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Filter;
