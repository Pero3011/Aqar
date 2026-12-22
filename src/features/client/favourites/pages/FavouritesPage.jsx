import { Bookmark, Eye, Heart } from "lucide-react";
import { useMemo, useState } from "react";
import {
  FadeInItem,
  StaggerContainer,
} from "../../../../components/shared/PageMotion";
import Pagination from "../../../../components/shared/Pagination";
import FavouritesFilterBar from "../components/FavouritesFilterBar";
import FavouritesCardGrid from "../components/FavouritesCardGrid";
import { useFetch } from "../../../../hooks/useFetch";
import { propertyService } from "../../../../services/propertyService";
import { ErrorState, LoadingState } from "../../../../components/shared/DataState";
import { useFavourites } from "../../../../context/FavouritesContext";
import Modal from "../../../../components/shared/Modal";

function formatSavedDate(value) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "Recently";
  return d.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
}

function FavouritesPage() {
  const { favourites: savedIds, toggleFavourite, loading: favLoading } = useFavourites();
  const { data: properties, loading, error, retry } = useFetch(
    () => propertyService.getProperties(),
    [],
  );

  const [search, setSearch] = useState("");
  const [activeDistrict, setActiveDistrict] = useState("All Districts");
  const [sortBy, setSortBy] = useState("newest");
  const [showEmptyPreview, setShowEmptyPreview] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [confirmId, setConfirmId] = useState(null);
  const [removeError, setRemoveError] = useState("");
  const [isRemoving, setIsRemoving] = useState(false);
  const perPage = 6;

  const savedIdSet = useMemo(() => new Set((savedIds || []).map((id) => String(id))), [savedIds]);

  const favourites = useMemo(() => {
    const list = properties || [];
    // keep order by savedIds (latest added at end) then reverse for newest-first default feel
    return (savedIds || [])
      .map((id) => list.find((p) => String(p.id) === String(id)))
      .filter(Boolean)
      .map((p) => ({
        id: p.id,
        title: p.title,
        location: p.location,
        district: p.city || "Cairo",
        badgeLocation: p.neighborhood || p.city || "Aqar",
        price: p.price,
        beds: p.bedrooms || 0,
        baths: p.baths || 0,
        area: p.area || 0,
        status: p.status,
        availabilityNote: p.status === "Available" ? "Available now" : "Currently rented",
        savedOn: formatSavedDate(p.createdAt || Date.now()),
        image: p.image,
      }));
  }, [properties, savedIds]);

  const handleRemove = (id) => {
    setRemoveError("");
    setConfirmId(id);
  };

  const confirmRemove = async () => {
    if (!confirmId) return;
    try {
      setIsRemoving(true);
      setRemoveError("");
      const result = await toggleFavourite(confirmId);
      if (result?.ok) {
        setConfirmId(null);
      } else {
        setRemoveError(result?.error?.message || "Could not remove this property. Please try again.");
      }
    } finally {
      setIsRemoving(false);
    }
  };

  const filteredFavourites = useMemo(() => {
    const base = showEmptyPreview ? [] : favourites;
    return base
      .filter((item) => {
        const matchesDistrict =
          activeDistrict === "All Districts" || item.district === activeDistrict;
        const query = search.trim().toLowerCase();
        const matchesSearch =
          !query ||
          item.title.toLowerCase().includes(query) ||
          item.location.toLowerCase().includes(query) ||
          String(item.badgeLocation || "").toLowerCase().includes(query);
        return matchesDistrict && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        // newest saved: keep original order reversed (savedIds append order) by index
        const ai = (savedIds || []).findIndex((id) => String(id) === String(a.id));
        const bi = (savedIds || []).findIndex((id) => String(id) === String(b.id));
        return bi - ai;
      });
  }, [favourites, showEmptyPreview, activeDistrict, search, sortBy, savedIds]);

  // Frontend pagination
  const totalPages = Math.max(1, Math.ceil(filteredFavourites.length / perPage));
  const safePage = Math.min(currentPage, totalPages);
  const pageItems = filteredFavourites.slice((safePage - 1) * perPage, safePage * perPage);

  // keep page valid when filters change
  if (currentPage !== safePage) {
    // schedule-safe: render will be consistent next pass; avoid setState in render by using derived safePage for slicing
  }

  return (
    <StaggerContainer
      stagger={0.1}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6"
    >
      <FadeInItem
        as="header"
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <section className="flex flex-col gap-1">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#7D5700]">
            <Bookmark size={12} fill="currentColor" />
            <span>Curated Portfolios</span>
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-bold text-primary">
              My Favorites
            </h1>
            <span className="bg-bgLight text-subText text-xs font-semibold px-3 py-1 rounded-full">
              {savedIdSet.size} Saved Residences
            </span>
          </div>
        </section>

        <section className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => { setShowEmptyPreview(false); setCurrentPage(1); }}
            className={"inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border shadow-2xs transition-colors " + (!showEmptyPreview ? "bg-white border-gray-200 text-primary" : "bg-bgLight border-transparent text-subText hover:text-primary")}
          >
            <Heart size={14} fill="currentColor" />
            <span>{"Saved (" + savedIdSet.size + ")"}</span>
          </button>

          <button
            type="button"
            onClick={() => { setShowEmptyPreview((prev) => !prev); setCurrentPage(1); }}
            className={"inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border shadow-2xs transition-colors " + (showEmptyPreview ? "bg-primary border-primary text-white" : "bg-white border-gray-200 text-subText hover:text-primary")}
          >
            <Eye size={14} />
            <span>Empty State Preview</span>
          </button>
        </section>
      </FadeInItem>

      <FadeInItem>
        <FavouritesFilterBar
          search={search}
          onSearchChange={(val) => {
            setSearch(val);
            setCurrentPage(1);
          }}
          activeDistrict={activeDistrict}
          onDistrictChange={(val) => {
            setActiveDistrict(val);
            setCurrentPage(1);
          }}
          sortBy={sortBy}
          onSortChange={(val) => { setSortBy(val); setCurrentPage(1); }}
        />
      </FadeInItem>

      <FadeInItem>
        {(loading || favLoading) && <LoadingState message="Loading saved residences..." />}
        {error && <ErrorState message={error} onRetry={retry} />}
        {!loading && !favLoading && !error && (
          <FavouritesCardGrid
            properties={pageItems}
            onRemove={handleRemove}
          />
        )}
      </FadeInItem>

      <FadeInItem className="rounded-2xl overflow-hidden border border-gray-100 shadow-xs">
        <Pagination
          currentPage={safePage}
          totalItems={filteredFavourites.length}
          perPage={perPage}
          itemLabel="curated listings"
          onPageChange={setCurrentPage}
        />
      </FadeInItem>

      <Modal
        open={Boolean(confirmId)}
        title="Remove from favourites?"
        onClose={() => setConfirmId(null)}
        maxWidth="max-w-md"
      >
        <p className="text-sm text-subText">
          This property will be removed from your saved residences. You can save it again later.
        </p>
        {removeError && (
          <p role="alert" className="mt-3 text-sm font-medium text-red-600">{removeError}</p>
        )}
        <div className="mt-5 flex items-center justify-end gap-2">
          <button type="button" disabled={isRemoving} onClick={() => setConfirmId(null)} className="px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-subText hover:bg-neutral disabled:opacity-60">
            Keep it
          </button>
          <button type="button" disabled={isRemoving} onClick={confirmRemove} className="px-4 py-2 rounded-lg bg-red-600 text-white text-sm font-semibold hover:bg-red-700 disabled:opacity-60">
            {isRemoving ? "Removing..." : "Remove"}
          </button>
        </div>
      </Modal>
    </StaggerContainer>
  );
}

export default FavouritesPage;
