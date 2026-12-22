import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  LayoutGrid,
  List,
  X,
} from "lucide-react";
import {
  FadeInItem,
  StaggerContainer,
} from "../../../components/shared/PageMotion";
import PropCard from "./PropCard";
import { useFetch } from "../../../hooks/useFetch";
import { propertyService } from "../../../services/propertyService";
import { ErrorState, LoadingState } from "../../../components/shared/DataState";
import { useFavourites } from "../../../context/FavouritesContext";

const sortOptions = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
];

const PER_PAGE = 6;
const selectClass = "cursor-pointer appearance-none bg-transparent pr-5 text-sm font-semibold text-primary outline-none";

function normalizeText(v) {
  return String(v || "").toLowerCase().trim();
}

function matchesBedrooms(propertyBedrooms, selectedBedrooms) {
  if (!selectedBedrooms || selectedBedrooms.length === 0) return true;
  const bed = Number(propertyBedrooms || 0);
  return selectedBedrooms.some((label) => {
    if (label === "1 Bed") return bed === 1;
    if (label === "2 Beds") return bed === 2;
    if (label === "3 Beds") return bed === 3;
    if (label === "4+ Beds") return bed >= 4;
    return true;
  });
}

function MatchingResults({ filters, onClearFilters }) {
  const { data: fetchedProperties, loading, error, retry } = useFetch(
    () => propertyService.getProperties(),
    [],
  );

  const [sortBy, setSortBy] = useState("newest");
  const [view, setView] = useState("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const { isFavourite, toggleFavourite } = useFavourites();
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  // Reset to page 1 when filters/sort change (client-side pagination).
  useEffect(() => {
    setCurrentPage(1);
  }, [filters, sortBy]);

  // --- Frontend filtering ---------------------------------------------------
  const filteredProperties = useMemo(() => {
    const list = fetchedProperties || [];
    const keyword = normalizeText(filters?.keyword);
    const city = filters?.city || "All Cities";
    const neighborhood = filters?.neighborhood || "All Neighborhoods";
    const minPrice = Number(filters?.minPrice ?? 0);
    const maxPrice = Number(filters?.maxPrice ?? 100000);
    const bedrooms = filters?.bedrooms || [];

    return list.filter((p) => {
      if (city !== "All Cities" && normalizeText(p.city) !== normalizeText(city)) return false;
      if (neighborhood !== "All Neighborhoods" && normalizeText(p.neighborhood) !== normalizeText(neighborhood)) return false;
      if (Number(p.price || 0) < minPrice || Number(p.price || 0) > maxPrice) return false;
      if (!matchesBedrooms(p.bedrooms, bedrooms)) return false;
      if (keyword) {
        const hay = [p.title, p.location, p.city, p.neighborhood, p.reference, p.description]
          .map(normalizeText)
          .join(" ");
        if (!hay.includes(keyword)) return false;
      }
      return true;
    });
  }, [fetchedProperties, filters]);

  // --- Frontend sorting -----------------------------------------------------
  const sortedProperties = useMemo(() => {
    const sorted = [...filteredProperties];
    let compareProperties;
    if (sortBy === "price-asc") compareProperties = (a, b) => a.price - b.price;
    else if (sortBy === "price-desc") compareProperties = (a, b) => b.price - a.price;
    else if (sortBy === "rating") compareProperties = (a, b) => (b.rating || 0) - (a.rating || 0);
    else compareProperties = (a, b) => (a.listedDaysAgo ?? 999999) - (b.listedDaysAgo ?? 999999);
    return sorted.sort(compareProperties);
  }, [filteredProperties, sortBy]);

  // --- Frontend pagination --------------------------------------------------
  const totalResults = sortedProperties.length;
  const totalPages = Math.max(1, Math.ceil(totalResults / PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PER_PAGE;
  const paginatedProperties = sortedProperties.slice(startIndex, startIndex + PER_PAGE);

  useEffect(() => {
    if (currentPage !== safePage) setCurrentPage(safePage);
  }, [currentPage, safePage]);

  const handleSortChange = (event) => setSortBy(event.target.value);

  const toggleFavorite = async (id) => {
    const isSaved = isFavourite(id);
    const result = await toggleFavourite(id);
    if (!result?.ok) {
      setToast({
        id: Date.now(),
        saved: false,
        title: result?.reason === "auth" ? "Sign in required" : "Could not update favorites",
        message: result?.reason === "auth"
          ? "Please sign in to save properties to your favorites."
          : (result?.error?.message || "Something went wrong. Please try again."),
      });
      return;
    }
    setToast({
      id: Date.now(),
      saved: result.saved,
      title: result.saved ? "Property Saved" : "Removed from favorites",
      message: result.saved ? "Added to your curated favorites list" : "Removed from your curated favorites list",
    });
  };

  const goToPage = (page) => {
    let nextPage = page;
    if (nextPage < 1) nextPage = 1;
    if (nextPage > totalPages) nextPage = totalPages;
    setCurrentPage(nextPage);
  };

  const isGridView = view === "grid";
  const isListView = view === "list";
  const gridButtonClassName = "rounded-md p-1.5 transition-colors " + (isGridView ? "bg-white text-primary shadow-sm" : "text-[#75777E] hover:text-primary");
  const listButtonClassName = "rounded-md p-1.5 transition-colors " + (isListView ? "bg-white text-primary shadow-sm" : "text-[#75777E] hover:text-primary");
  const resultsGridClassName = "grid gap-6 " + (isListView ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3");

  const activeFilterPills = [];
  if (filters?.city && filters.city !== "All Cities") activeFilterPills.push({ id: "city", label: "City: " + filters.city });
  if (filters?.neighborhood && filters.neighborhood !== "All Neighborhoods") activeFilterPills.push({ id: "neighborhood", label: "Area: " + filters.neighborhood });
  if ((filters?.minPrice ?? 0) > 0 || (filters?.maxPrice ?? 100000) < 100000) {
    activeFilterPills.push({ id: "price", label: "EGP " + Number(filters.minPrice || 0).toLocaleString() + " - " + Number(filters.maxPrice || 100000).toLocaleString() });
  }
  if (filters?.bedrooms?.length) activeFilterPills.push({ id: "beds", label: "Beds: " + filters.bedrooms.join(", ") });
  if (filters?.keyword) activeFilterPills.push({ id: "keyword", label: 'Search: "' + filters.keyword + '"' });

  const hasFilters = activeFilterPills.length > 0;
  const from = totalResults === 0 ? 0 : startIndex + 1;
  const to = Math.min(startIndex + paginatedProperties.length, totalResults);

  // Build page items (simple window)
  const pageItems = [];
  for (let i = 1; i <= totalPages; i += 1) {
    if (i === 1 || i === totalPages || Math.abs(i - safePage) <= 1) pageItems.push(i);
    else if (pageItems[pageItems.length - 1] !== "ellipsis") pageItems.push("ellipsis");
  }

  const renderPageItem = (item) => {
    if (item === "ellipsis") {
      return <span key={"ellipsis-" + Math.random()} className="w-8 text-center text-xs font-semibold text-[#75777E]">...</span>;
    }
    const isActivePage = safePage === item;
    const pageButtonClassName = "flex h-9 w-9 items-center justify-center rounded-lg text-xs font-semibold transition-colors " + (isActivePage ? "bg-primary text-white shadow-sm" : "bg-bgLight text-primary hover:bg-[#E7E8EB]");
    return (
      <button key={item} type="button" aria-label={"Go to page " + item} aria-current={isActivePage ? "page" : undefined} onClick={() => goToPage(item)} className={pageButtonClassName}>
        {item}
      </button>
    );
  };

  return (
    <section aria-labelledby="matching-results-title" className="-mx-8 -mb-8 w-[calc(100%+4rem)] bg-neutral sm:-mx-6 sm:w-[calc(100%+3rem)] lg:-mx-8 lg:w-[calc(100%+4rem)]">
      <div className="mx-auto w-full max-w-7xl px-6 py-8 md:px-12">
        <div className="flex flex-col justify-between gap-4 pb-6 md:flex-row md:items-center">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <h2 id="matching-results-title" className="text-xl font-semibold text-primary md:text-[20px]">
                {totalResults} Properties Found
              </h2>
              <span className="rounded-full bg-[#E7E8EB] px-2.5 py-0.5 text-xs font-semibold text-subText">
                {filters?.city && filters.city !== "All Cities" ? filters.city : "All Locations"}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {activeFilterPills.map((filter) => (
                <span key={filter.id} className="inline-flex items-center gap-1.5 rounded-full bg-[#E7E8EB] px-2.5 py-1 text-[11px] font-semibold text-primary">
                  {filter.label}
                </span>
              ))}
              {hasFilters && (
                <button type="button" onClick={onClearFilters} className="ml-1 text-[11px] font-semibold text-secondary hover:underline">
                  Clear all
                </button>
              )}
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-lg bg-bgLight px-3 py-1.5">
              <span className="text-[11px] font-semibold text-subText">Sort:</span>
              <div className="relative">
                <select aria-label="Sort properties" value={sortBy} onChange={handleSortChange} className={selectClass}>
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
                <ChevronDown size={16} className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[#75777E]" />
              </div>
            </div>

            <div className="flex items-center rounded-lg bg-bgLight p-1">
              <button type="button" aria-label="Grid view" aria-pressed={isGridView} onClick={() => setView("grid")} className={gridButtonClassName}>
                <LayoutGrid size={20} />
              </button>
              <button type="button" aria-label="List view" aria-pressed={isListView} onClick={() => setView("list")} className={listButtonClassName}>
                <List size={20} />
              </button>
            </div>
          </div>
        </div>

        {loading && <LoadingState message="Loading properties..." />}
        {error && <ErrorState message={error} onRetry={retry} />}
        {!loading && !error && (
          <>
            {paginatedProperties.length === 0 ? (
              <div className="rounded-2xl border border-gray-100 bg-white p-10 text-center">
                <p className="text-base font-semibold text-primary">No properties match your filters.</p>
                <p className="mt-1 text-sm text-subText">Try clearing filters or searching a different area.</p>
              </div>
            ) : (
              <StaggerContainer key={view + "-" + sortBy + "-" + safePage} stagger={0.06} className={resultsGridClassName}>
                {paginatedProperties.map((property) => (
                  <FadeInItem key={property.id} y={16} duration={0.4}>
                    <PropCard
                      property={{ ...property, isFavorite: isFavourite(property.id) }}
                      view={view}
                      onToggleFavorite={toggleFavorite}
                    />
                  </FadeInItem>
                ))}
              </StaggerContainer>
            )}
          </>
        )}

        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-gray-100 bg-white px-6 py-6 shadow-sm sm:flex-row">
          <p className="text-sm text-subText">
            Showing <span className="font-semibold text-primary">{from} - {to}</span> of <span className="font-semibold text-primary">{totalResults}</span> residences
          </p>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <button type="button" onClick={() => goToPage(safePage - 1)} disabled={safePage === 1} className="flex items-center gap-1 rounded-lg bg-bgLight px-3.5 py-2 text-xs font-semibold text-subText transition-colors hover:bg-[#E7E8EB] disabled:cursor-not-allowed disabled:opacity-40">
              <ChevronLeft size={18} />
              <span>Previous</span>
            </button>

            {pageItems.map((item, idx) => item === "ellipsis" ? (
              <span key={"e-" + idx} className="w-8 text-center text-xs font-semibold text-[#75777E]">...</span>
            ) : renderPageItem(item))}

            <button type="button" onClick={() => goToPage(safePage + 1)} disabled={safePage === totalPages} className="flex items-center gap-1 rounded-lg bg-bgLight px-3.5 py-2 text-xs font-semibold text-subText transition-colors hover:bg-[#E7E8EB] disabled:cursor-not-allowed disabled:opacity-40">
              <span>Next</span>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {toast && (
          <motion.aside key={toast.id} role="status" aria-live="polite" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }} className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl bg-primary px-4 py-3 text-white shadow-2xl">
            <span className={"flex h-7 w-7 shrink-0 items-center justify-center rounded-full " + (toast.saved ? "bg-[#10B981]" : "bg-[#75777E]")}>
              {toast.saved ? <Check size={18} /> : <Heart size={18} />}
            </span>
            <div className="flex flex-col pr-2">
              <span className="text-base font-semibold leading-none">{toast.title}</span>
              <span className="mt-1 text-[11px] text-slate-300">{toast.message}</span>
            </div>
            <button type="button" aria-label="Dismiss notification" onClick={() => setToast(null)} className="ml-2 text-slate-300 transition-colors hover:text-white">
              <X size={18} />
            </button>
          </motion.aside>
        )}
      </AnimatePresence>
    </section>
  );
}

export default MatchingResults;
