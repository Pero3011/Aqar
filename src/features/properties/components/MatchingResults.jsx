import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Anchor,
  Bath,
  BedDouble,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  Landmark,
  LayoutGrid,
  List,
  Ruler,
  Trees,
  X,
} from "lucide-react";
import {
  FadeInItem,
  StaggerContainer,
} from "../../../components/shared/PageMotion";
import PropertyCard from "./PropertyCard";

const properties = [
  {
    id: 1,
    title: "Modern Nile View Penthouse",
    location: "Zamalek, Cairo",
    price: 38000,
    status: "Available",
    tour3d: true,
    listedDaysAgo: 1,
    rating: 4.9,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAy0Gmh_BfNxTPIiuwb9ShCOQxWgRVy_sw1NRKIDj-U2zj9AVa8VVzdzNu92sMyfhqe3deoNMAtgBd_yS0z3zwEitloq6X45vG5Nyzu7lOVpMu-31QyesszxNIF4Za7CfYWMsuZfDPVVhTLZcxrP7WtkiSqilr3IohLbLWfa64DqlVaHCyhCvAiq7jwDRI7-dVbCmhLq3Mauann0DJiObZq8-dYRbKDlCWR-H93Tu0",
    imageAlt:
      "Expansive luxury penthouse living room in Zamalek Cairo with floor-to-ceiling glass windows offering a panoramic view of the Nile River at golden hour",
    specs: [
      { icon: BedDouble, label: "3 Beds" },
      { icon: Bath, label: "2 Baths" },
      { icon: Ruler, label: "220 m²" },
    ],
  },
  {
    id: 2,
    title: "Spacious Garden Duplex",
    location: "5th Settlement, New Cairo",
    price: 26000,
    status: "Available",
    tour3d: false,
    listedDaysAgo: 3,
    rating: 4.7,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBFVnX_fsO6aG2Vv_W_zcvjjJd_eZhnj2r_m9uucTXO9N_0-Cukk7xe7UBNtDuhtglDJUnv2tNj7lbGJ_38O8qSdf-KYIcMJ9nlUFaG91JjZHgiAGNwAyeEaK1WbTQETWAGWEyMFtrnqYdqNHBEQBGzRhN8ZcIwAbiWM0Vlj5ts4ZfNhms7Pil1af1Ga3I0Ed2-KDcv1XPBmi8Q33zhHT6QXuysoZ1TZeVZxRVkxsk",
    imageAlt:
      "Modern geometric stone duplex villa in New Cairo with a private lush manicured garden, plunge pool and outdoor wooden deck",
    specs: [
      { icon: BedDouble, label: "4 Beds" },
      { icon: Trees, label: "Garden" },
      { icon: Ruler, label: "280 m²" },
    ],
  },
  {
    id: 3,
    title: "Contemporary Furnished Flat",
    location: "Degla, Maadi, Cairo",
    price: 18500,
    status: "Rented",
    tour3d: false,
    listedDaysAgo: 5,
    rating: 4.5,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD4lK3A7SK0PtQqUzgApYw3YInc_J7pkv135MsZ-HktwzNaU5UDi0LMR0dIUdLWGbjefzRKQYUPINEFig-eE69m2_qXWjnxq1dlgtgC4o-IgCG1D8p_BpspxDnBzNkRDas0SacLVHaaPSjlWjV1YSXqJlLoO-DhlUsYwLbQJ0h1yXwoE-NZlPbSOhoS5SfgdlRAeoYvHHwxiNswIkPBkc-gMzCM6C-qrGzzl6-LAZs",
    imageAlt:
      "Tastefully designed scandinavian minimalist apartment in Degla Maadi Cairo with leafy tree views and warm oak parquet flooring",
    specs: [
      { icon: BedDouble, label: "2 Beds" },
      { icon: Bath, label: "2 Baths" },
      { icon: Ruler, label: "140 m²" },
    ],
  },
  {
    id: 4,
    title: "Boutique Compound Residence",
    location: "Sheikh Zayed, Giza",
    price: 22000,
    status: "Available",
    tour3d: false,
    listedDaysAgo: 7,
    rating: 4.8,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDRh2HjXbcEMBl_uxdK4V_tlQhxSFS6x85ki-BLHVJ1fqT1YPIWVDDB0oSCd5G-Ns24irtWyxvHB287vKo4Ff7eBihN5OfDQiQ_FgC6h7WWrbfXyeQPTuDvI-NWjwO1jjEyVxJ2NRcsM8kPix36RlIHbnHGVGXFjsXg5tHWkX4x3CNR3QmLAnJQHz8WfALC6-UxTci_IEA2JR1YveKf5z14wYc01RIaEmU8Lct8mm4",
    imageAlt:
      "High-end boutique residential compound apartment in Sheikh Zayed Giza with an expansive terrace facing landscaped water features",
    specs: [
      { icon: BedDouble, label: "3 Beds" },
      { icon: Bath, label: "2 Baths" },
      { icon: Ruler, label: "185 m²" },
    ],
  },
  {
    id: 5,
    title: "High-Ceiling Heritage Loft",
    location: "Downtown, Cairo",
    price: 16000,
    status: "Available",
    tour3d: false,
    listedDaysAgo: 9,
    rating: 4.6,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuASz6fWTQQ2lYAC4MJdF1e7XfuHqdkXzIUmTm0EhvAgIe0Wg80hKe9GM3TjYcKDKDTU3XOTxIjWcW18ZPnzQhCgfyLSxMqqO5_NpDrAknKMboLATSjArMESIG0lg9Ytdz0Yk7XzfPwzglnu3uW1QUwHYCktk9OmDNrtHoAYpkXC_HmtIddlhJ5cZaVV1t38KZy3Dbm3cV_uMUmTFEZkSiREg95nIzbim5MtEQLXmcY",
    imageAlt:
      "Restored Parisian Belle Epoque style loft in Downtown Cairo with soaring ceilings, ornate crown molding and French doors",
    specs: [
      { icon: BedDouble, label: "2 Beds" },
      { icon: Landmark, label: "Heritage" },
      { icon: Ruler, label: "160 m²" },
    ],
  },
  {
    id: 6,
    title: "Gleem Waterfront Panoramic Flat",
    location: "San Stefano, Alexandria",
    price: 30000,
    status: "Available",
    tour3d: false,
    listedDaysAgo: 11,
    rating: 4.4,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAiondrlMGQ_3KGZQKKYW3vLTITmYZs3UN6p__sEvpghLE5-FVEgwOIuAtsdYyxjtzXUUmtKWxeeyZ73VpUbrYkj8wB-DEYrzpGtWWeS_jOIoNZziXgXfoGPQVlbLDocZSoe94xjnsfK8buSKaeEgaQ7nZC7yPF_wmgfdFxyoQDAa_67Y-iG9tCJucrTi_Fm_hmazDlCzPeeEOYrMciTrtcuSNtRbRlSxvhq2C7l7c",
    imageAlt:
      "Direct seafront luxury flat in Alexandria Egypt along the Mediterranean Corniche with turquoise sea views and curved panorama windows",
    specs: [
      { icon: BedDouble, label: "3 Beds" },
      { icon: Anchor, label: "Seafront" },
      { icon: Ruler, label: "210 m²" },
    ],
  },
];

const initialFilters = [
  { id: "city", label: "City: Cairo" },
  { id: "beds", label: "2-3 Beds" },
  { id: "price", label: "EGP 10k - 40k" },
];

const sortOptions = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
];

const totalResults = 142;
const totalPages = 12;
const pageItems = [1, 2, 3, "ellipsis", 12];

const selectClass =
  "cursor-pointer appearance-none bg-transparent pr-5 text-sm font-semibold text-primary outline-none";

function MatchingResults() {
  const [filters, setFilters] = useState(initialFilters);
  const [sortBy, setSortBy] = useState("price-desc");
  const [view, setView] = useState("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [favorites, setFavorites] = useState([1, 4]);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return undefined;

    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const sortedProperties = useMemo(() => {
    const sorted = [...properties];

    switch (sortBy) {
      case "price-asc":
        return sorted.sort((a, b) => a.price - b.price);
      case "price-desc":
        return sorted.sort((a, b) => b.price - a.price);
      case "rating":
        return sorted.sort((a, b) => b.rating - a.rating);
      default:
        return sorted.sort((a, b) => a.listedDaysAgo - b.listedDaysAgo);
    }
  }, [sortBy]);

  const removeFilter = (id) => {
    setFilters((current) => current.filter((filter) => filter.id !== id));
  };

  const toggleFavorite = (id) => {
    const isSaved = favorites.includes(id);

    setFavorites((current) =>
      isSaved
        ? current.filter((favorite) => favorite !== id)
        : [...current, id],
    );

    setToast({
      id: Date.now(),
      saved: !isSaved,
      title: isSaved ? "Removed from favorites" : "Property Saved",
      message: isSaved
        ? "Removed from your curated favorites list"
        : "Added to your curated favorites list",
    });
  };

  const goToPage = (page) => {
    setCurrentPage(Math.min(Math.max(page, 1), totalPages));
  };

  return (
    <section
      aria-labelledby="matching-results-title"
      className="-mx-8 -mb-8 w-[calc(100%+4rem)] bg-neutral sm:-mx-6 sm:w-[calc(100%+3rem)] lg:-mx-8 lg:w-[calc(100%+4rem)]"
    >
      <div className="mx-auto w-full max-w-7xl px-6 py-8 md:px-12">
        {/* Results header & controls */}
        <div className="flex flex-col justify-between gap-4 pb-6 md:flex-row md:items-center">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <h2
                id="matching-results-title"
                className="text-xl font-semibold text-primary md:text-[20px]"
              >
                {totalResults} Properties Found
              </h2>
              <span className="rounded-full bg-[#E7E8EB] px-2.5 py-0.5 text-xs font-semibold text-subText">
                Cairo &amp; Giza
              </span>
            </div>

            {/* Active filter pills */}
            <div className="flex flex-wrap items-center gap-2">
              {filters.map((filter) => (
                <span
                  key={filter.id}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E7E8EB] px-2.5 py-1 text-[11px] font-semibold text-primary"
                >
                  {filter.label}
                  <button
                    type="button"
                    aria-label={`Remove ${filter.label} filter`}
                    onClick={() => removeFilter(filter.id)}
                    className="flex items-center text-subText transition-colors hover:text-red-600"
                  >
                    <X size={14} />
                  </button>
                </span>
              ))}

              {filters.length > 0 && (
                <button
                  type="button"
                  onClick={() => setFilters([])}
                  className="ml-1 text-[11px] font-semibold text-secondary hover:underline"
                >
                  Clear all
                </button>
              )}
            </div>
          </div>

          {/* Sort & view toggle */}
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-lg bg-[#F2F3F6] px-3 py-1.5">
              <span className="text-[11px] font-semibold text-subText">
                Sort:
              </span>
              <div className="relative">
                <select
                  aria-label="Sort properties"
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  className={selectClass}
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={16}
                  className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[#75777E]"
                />
              </div>
            </div>

            <div className="flex items-center rounded-lg bg-[#F2F3F6] p-1">
              <button
                type="button"
                aria-label="Grid view"
                aria-pressed={view === "grid"}
                onClick={() => setView("grid")}
                className={`rounded-md p-1.5 transition-colors ${
                  view === "grid"
                    ? "bg-white text-primary shadow-sm"
                    : "text-[#75777E] hover:text-primary"
                }`}
              >
                <LayoutGrid size={20} />
              </button>
              <button
                type="button"
                aria-label="List view"
                aria-pressed={view === "list"}
                onClick={() => setView("list")}
                className={`rounded-md p-1.5 transition-colors ${
                  view === "list"
                    ? "bg-white text-primary shadow-sm"
                    : "text-[#75777E] hover:text-primary"
                }`}
              >
                <List size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Property cards */}
        <StaggerContainer
          key={`${view}-${sortBy}`}
          stagger={0.06}
          className={`grid gap-6 ${
            view === "list"
              ? "grid-cols-1"
              : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {sortedProperties.map((property) => (
            <FadeInItem key={property.id} y={16} duration={0.4}>
              <PropertyCard
                property={{
                  ...property,
                  isFavorite: favorites.includes(property.id),
                }}
                view={view}
                onToggleFavorite={toggleFavorite}
              />
            </FadeInItem>
          ))}
        </StaggerContainer>

        {/* Pagination */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-gray-100 bg-white px-6 py-6 shadow-sm sm:flex-row">
          <p className="text-sm text-subText">
            Showing <span className="font-semibold text-primary">1 - 6</span> of{" "}
            <span className="font-semibold text-primary">{totalResults}</span>{" "}
            residences
          </p>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <button
              type="button"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="flex items-center gap-1 rounded-lg bg-[#F2F3F6] px-3.5 py-2 text-xs font-semibold text-subText transition-colors hover:bg-[#E7E8EB] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={18} />
              <span>Previous</span>
            </button>

            {pageItems.map((item) =>
              item === "ellipsis" ? (
                <span
                  key="ellipsis"
                  className="w-8 text-center text-xs font-semibold text-[#75777E]"
                >
                  ...
                </span>
              ) : (
                <button
                  key={item}
                  type="button"
                  aria-label={`Go to page ${item}`}
                  aria-current={currentPage === item ? "page" : undefined}
                  onClick={() => goToPage(item)}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-semibold transition-colors ${
                    currentPage === item
                      ? "bg-primary text-white shadow-sm"
                      : "bg-[#F2F3F6] text-primary hover:bg-[#E7E8EB]"
                  }`}
                >
                  {item}
                </button>
              ),
            )}

            <button
              type="button"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="flex items-center gap-1 rounded-lg bg-[#F2F3F6] px-3.5 py-2 text-xs font-semibold text-subText transition-colors hover:bg-[#E7E8EB] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>Next</span>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Favorite feedback toast */}
      <AnimatePresence mode="wait">
        {toast && (
          <motion.aside
            key={toast.id}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl bg-primary px-4 py-3 text-white shadow-2xl"
          >
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                toast.saved ? "bg-[#10B981]" : "bg-[#75777E]"
              }`}
            >
              {toast.saved ? <Check size={18} /> : <Heart size={18} />}
            </span>
            <div className="flex flex-col pr-2">
              <span className="text-base font-semibold leading-none">
                {toast.title}
              </span>
              <span className="mt-1 text-[11px] text-slate-300">
                {toast.message}
              </span>
            </div>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => setToast(null)}
              className="ml-2 text-slate-300 transition-colors hover:text-white"
            >
              <X size={18} />
            </button>
          </motion.aside>
        )}
      </AnimatePresence>
    </section>
  );
}

export default MatchingResults;
