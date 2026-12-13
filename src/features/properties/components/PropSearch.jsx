import { useState } from "react";
import { Building2, MapPin, Search } from "lucide-react";
import {
  FadeInItem,
  StaggerContainer,
} from "../../../components/shared/PageMotion";

const propertyTypes = [
  "Penthouses & Apartments",
  "Duplexes & Townhomes",
  "Waterfront Lofts",
];

function PropSearch() {
  // --- Search form state ----------------------------------------------------
  const [destination, setDestination] = useState("Zamalek, Cairo");
  const [propertyType, setPropertyType] = useState(propertyTypes[0]);

  // --- Event handlers -------------------------------------------------------
  const handleDestinationChange = (event) => {
    setDestination(event.target.value);
  };

  const handlePropertyTypeChange = (event) => {
    setPropertyType(event.target.value);
  };

  const handleSearch = (event) => {
    event.preventDefault();
    // Search handling will be wired up when the results data is available.
  };

  return (
    <section className="relative -mx-8 -mt-8 w-[calc(100%+4rem)] overflow-hidden bg-linear-to-br from-[#000615] via-primary to-[#001F42] px-6 py-12 text-white sm:-mx-6 sm:w-[calc(100%+3rem)] md:px-12 md:py-16 lg:-mx-8 lg:w-[calc(100%+4rem)]">
      {/* Geometric arabesque watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.035]"
      >
        <svg
          viewBox="0 0 100 100"
          className="h-250 w-250 fill-none stroke-current text-white"
          strokeWidth="1.2"
        >
          <path d="M50 0 L100 50 L50 100 L0 50 Z" />
          <path d="M50 15 L85 50 L50 85 L15 50 Z" />
          <circle cx="50" cy="50" r="35" />
          <circle cx="50" cy="50" r="20" />
          <path d="M0 0 L100 100 M100 0 L0 100" />
        </svg>
      </div>

      {/* Soft radiant glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 top-1/4 h-96 w-96 rounded-full bg-[#FFDEAB]/10 blur-[100px]"
      />
      <StaggerContainer>
        <FadeInItem>
          <div className="relative z-10 mx-auto max-w-7xl">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#FFDEAB]" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#FFDEAB]">
                  Cairo • Giza • Alexandria Portfolio
                </span>
              </div>

              <h1 className="text-[32px] font-bold leading-10 tracking-tight md:text-[48px] md:leading-14">
                Discover Exceptional{" "}
                <span className="font-bold text-[#FFDEAB]">
                  Living in Egypt
                </span>
              </h1>

              <p className="max-w-2xl text-base leading-6.5 text-slate-300 md:text-lg">
                Curated luxury apartments, penthouses, and residences for rent
                across Cairo, Giza, and Alexandria. Verified titles,
                concierge-managed.
              </p>
            </div>

            {/* Quick search overlay form */}
            <form
              onSubmit={handleSearch}
              className="mt-8 flex max-w-4xl flex-col items-stretch gap-3 rounded-xl bg-white p-3 shadow-xl md:flex-row md:items-center"
            >
              <div className="flex w-full flex-1 items-center gap-2 rounded-lg bg-neutral px-3 py-2">
                <MapPin size={24} className="shrink-0 text-secondary" />
                <div className="flex w-full min-w-0 flex-col">
                  <label
                    htmlFor="destination"
                    className="text-[10px] font-bold uppercase tracking-wider text-subText"
                  >
                    Destination
                  </label>
                  <input
                    id="destination"
                    type="text"
                    value={destination}
                    onChange={handleDestinationChange}
                    placeholder="Zamalek, New Cairo, Maadi, Sheikh Zayed..."
                    className="w-full truncate bg-transparent text-[16px] font-semibold text-primary outline-none placeholder:text-[#75777E]"
                  />
                </div>
              </div>

              <div className="mx-1 hidden h-8 w-px bg-[#E1E2E5] md:block" />

              <div className="flex w-full flex-1 items-center gap-2 rounded-lg bg-neutral px-3 py-2">
                <Building2 size={24} className="shrink-0 text-[#75777E]" />
                <div className="flex w-full min-w-0 flex-col">
                  <label
                    htmlFor="property-type"
                    className="text-[10px] font-bold uppercase tracking-wider text-subText"
                  >
                    Property Type
                  </label>
                  <select
                    id="property-type"
                    value={propertyType}
                    onChange={handlePropertyTypeChange}
                    className="w-full cursor-pointer bg-transparent text-[16px] font-semibold text-primary outline-none"
                  >
                    {propertyTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#FFDEAB] px-6 py-3.5 text-[16px] font-semibold text-[#271900] shadow-md transition-colors hover:bg-[#F4BE5D]"
              >
                <Search size={20} />
                <span>Find Homes</span>
              </button>
            </form>
          </div>
        </FadeInItem>
      </StaggerContainer>
    </section>
  );
}

export default PropSearch;
