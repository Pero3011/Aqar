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
  // --- State ----------------------------------------------------------------
  const {
    data: fetchedProperties,
    loading,
    error,
    retry,
  } = useFetch(() => propertyService.getProperties(), []);
  const [filters, setFilters] = useState(initialFilters);
  const [sortBy, setSortBy] = useState("price-desc");
  const [view, setView] = useState("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const { isFavourite, toggleFavourite: toggleSavedFavourite } =
    useFavourites();
  const [toast, setToast] = useState(null);

  // Hide the toast automatically a few seconds after it appears.
  useEffect(() => {
    if (!toast) {
      return undefined;
    }

    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  // --- Sorting --------------------------------------------------------------
  const sortedProperties = useMemo(() => {
    const properties = fetchedProperties || [];
    // Copy first so we never mutate the original `properties` array.
    const sorted = [...properties];

    // Pick one comparison function based on the selected option.
    let compareProperties;

    if (sortBy === "price-asc") {
      compareProperties = (a, b) => a.price - b.price;
    } else if (sortBy === "price-desc") {
      compareProperties = (a, b) => b.price - a.price;
    } else if (sortBy === "rating") {
      compareProperties = (a, b) => b.rating - a.rating;
    } else {
      // "newest" is the fallback: fewer days listed means newer.
      compareProperties = (a, b) => a.listedDaysAgo - b.listedDaysAgo;
    }

    return sorted.sort(compareProperties);
  }, [fetchedProperties, sortBy]);

  // --- Event handlers -------------------------------------------------------
  const handleSortChange = (event) => {
    setSortBy(event.target.value);
  };

  const removeFilter = (id) => {
    setFilters((current) => {
      return current.filter((filter) => filter.id !== id);
    });
  };

  const clearAllFilters = () => {
    setFilters([]);
  };

  const toggleFavorite = (id) => {
    const isSaved = isFavourite(id);

    // 1. Add or remove the property in the shared saved list.
    toggleSavedFavourite(id);

    // 2. Show a matching toast message.
    if (isSaved) {
      setToast({
        id: Date.now(),
        saved: false,
        title: "Removed from favorites",
        message: "Removed from your curated favorites list",
      });
    } else {
      setToast({
        id: Date.now(),
        saved: true,
        title: "Property Saved",
        message: "Added to your curated favorites list",
      });
    }
  };

  const goToPage = (page) => {
    // Clamp the requested page inside the valid range.
    let nextPage = page;

    if (nextPage < 1) {
      nextPage = 1;
    } else if (nextPage > totalPages) {
      nextPage = totalPages;
    }

    setCurrentPage(nextPage);
  };

  // --- Derived values -------------------------------------------------------
  const isGridView = view === "grid";
  const isListView = view === "list";
  const hasFilters = filters.length > 0;

  const gridButtonClassName = `rounded-md p-1.5 transition-colors ${
    isGridView
      ? "bg-white text-primary shadow-sm"
      : "text-[#75777E] hover:text-primary"
  }`;

  const listButtonClassName = `rounded-md p-1.5 transition-colors ${
    isListView
      ? "bg-white text-primary shadow-sm"
      : "text-[#75777E] hover:text-primary"
  }`;

  const resultsGridClassName = `grid gap-6 ${
    isListView ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
  }`;

  // The toast icon depends on whether the last action saved or removed.
  let toastIcon = null;
  let toastIconBackgroundClass = "";

  if (toast) {
    if (toast.saved) {
      toastIcon = <Check size={18} />;
      toastIconBackgroundClass = "bg-[#10B981]";
    } else {
      toastIcon = <Heart size={18} />;
      toastIconBackgroundClass = "bg-[#75777E]";
    }
  }

  const toastIconClassName = `flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${toastIconBackgroundClass}`;

  // Attach the current favorite state to a property before rendering it.
  const getCardProperty = (property) => {
    return {
      ...property,
      isFavorite: isFavourite(property.id),
    };
  };

  // Render a single pagination control: a page button or the "..." spacer.
  const renderPageItem = (item) => {
    if (item === "ellipsis") {
      return (
        <span
          key="ellipsis"
          className="w-8 text-center text-xs font-semibold text-[#75777E]"
        >
          ...
        </span>
      );
    }

    const isActivePage = currentPage === item;
    const ariaCurrent = isActivePage ? "page" : undefined;

    const pageButtonClassName = `flex h-9 w-9 items-center justify-center rounded-lg text-xs font-semibold transition-colors ${
      isActivePage
        ? "bg-primary text-white shadow-sm"
        : "bg-bgLight text-primary hover:bg-[#E7E8EB]"
    }`;

    return (
      <button
        key={item}
        type="button"
        aria-label={`Go to page ${item}`}
        aria-current={ariaCurrent}
        onClick={() => goToPage(item)}
        className={pageButtonClassName}
      >
        {item}
      </button>
    );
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

              {hasFilters && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="ml-1 text-[11px] font-semibold text-secondary hover:underline"
                >
                  Clear all
                </button>
              )}
            </div>
          </div>

          {/* Sort & view toggle */}
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-lg bg-bgLight px-3 py-1.5">
              <span className="text-[11px] font-semibold text-subText">
                Sort:
              </span>
              <div className="relative">
                <select
                  aria-label="Sort properties"
                  value={sortBy}
                  onChange={handleSortChange}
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

            <div className="flex items-center rounded-lg bg-bgLight p-1">
              <button
                type="button"
                aria-label="Grid view"
                aria-pressed={isGridView}
                onClick={() => setView("grid")}
                className={gridButtonClassName}
              >
                <LayoutGrid size={20} />
              </button>
              <button
                type="button"
                aria-label="List view"
                aria-pressed={isListView}
                onClick={() => setView("list")}
                className={listButtonClassName}
              >
                <List size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Property cards */}
        {loading && <LoadingState message="Loading properties..." />}
        {error && <ErrorState message={error} onRetry={retry} />}
        {!loading && !error && (
          <StaggerContainer
            key={`${view}-${sortBy}`}
            stagger={0.06}
            className={resultsGridClassName}
          >
            {sortedProperties.map((property) => (
              <FadeInItem key={property.id} y={16} duration={0.4}>
                <PropCard
                  property={getCardProperty(property)}
                  view={view}
                  onToggleFavorite={toggleFavorite}
                />
              </FadeInItem>
            ))}
          </StaggerContainer>
        )}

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
              className="flex items-center gap-1 rounded-lg bg-bgLight px-3.5 py-2 text-xs font-semibold text-subText transition-colors hover:bg-[#E7E8EB] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={18} />
              <span>Previous</span>
            </button>

            {pageItems.map(renderPageItem)}

            <button
              type="button"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="flex items-center gap-1 rounded-lg bg-bgLight px-3.5 py-2 text-xs font-semibold text-subText transition-colors hover:bg-[#E7E8EB] disabled:cursor-not-allowed disabled:opacity-40"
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
            <span className={toastIconClassName}>{toastIcon}</span>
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
