import { Bookmark, Eye, Heart } from "lucide-react";
import { useState } from "react";
import {
  FadeInItem,
  StaggerContainer,
} from "../../../../components/shared/PageMotion";
import Pagination from "../../../../components/shared/Pagination";
import FavouritesFilterBar from "../components/FavouritesFilterBar";
import FavouritesCardGrid from "../components/FavouritesCardGrid";
import { useFetch } from "../../../../hooks/useFetch";
import { propertyService } from "../../../../services/propertyService";
import {
  ErrorState,
  LoadingState,
} from "../../../../components/shared/DataState";
import { useFavourites } from "../../../../context/FavouritesContext";
import { allProperties } from "../../../../data/properties";

function FavouritesPage() {
  const { favourites: savedIds, toggleFavourite } = useFavourites();
  const { loading, error, retry } = useFetch(
    () => propertyService.getProperties(),
    [],
  );

  const favourites = savedIds
    .map((id) => allProperties.find((p) => String(p.id) === String(id)))
    .filter(Boolean)
    .map((p) => ({
      id: p.id,
      title: p.title,
      location: p.location,
      district: p.city || "Cairo",
      badgeLocation: p.neighborhood || p.location,
      price: p.price,
      beds: p.bedrooms || 3,
      baths: p.baths || 2,
      area: p.area || 180,
      status: p.status,
      availabilityNote: "Available from May",
      savedOn: "Feb 12, 2025",
      image: p.image,
    }));

  const [search, setSearch] = useState("");
  const [activeDistrict, setActiveDistrict] = useState("All Districts");
  const [sortBy, setSortBy] = useState("newest");
  const [showEmptyPreview, setShowEmptyPreview] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const handleRemove = (id) => {
    toggleFavourite(id);
  };

  const filteredFavourites = showEmptyPreview
    ? []
    : favourites
        .filter((item) => {
          const matchesDistrict =
            activeDistrict === "All Districts" ||
            item.district === activeDistrict;
          const query = search.trim().toLowerCase();
          const matchesSearch =
            !query ||
            item.title.toLowerCase().includes(query) ||
            item.location.toLowerCase().includes(query);
          return matchesDistrict && matchesSearch;
        })
        .sort((a, b) => {
          if (sortBy === "price-asc") return a.price - b.price;
          if (sortBy === "price-desc") return b.price - a.price;
          return 0;
        });

  return (
    <StaggerContainer
      stagger={0.1}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6"
    >
      {/* Heading */}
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
              {favourites.length} Saved Residences
            </span>
          </div>
        </section>

        <section className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowEmptyPreview(false)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border shadow-2xs transition-colors ${
              !showEmptyPreview
                ? "bg-white border-gray-200 text-primary"
                : "bg-bgLight border-transparent text-subText hover:text-primary"
            }`}
          >
            <Heart size={14} fill="currentColor" />
            <span>{`Saved (${favourites.length})`}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowEmptyPreview((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border shadow-2xs transition-colors ${
              showEmptyPreview
                ? "bg-primary border-primary text-white"
                : "bg-white border-gray-200 text-subText hover:text-primary"
            }`}
          >
            <Eye size={14} />
            <span>Empty State Preview</span>
          </button>
        </section>
      </FadeInItem>

      {/* Filter Bar */}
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
          onSortChange={setSortBy}
        />
      </FadeInItem>

      {/* Cards Grid */}
      <FadeInItem>
        {loading && <LoadingState message="Loading saved residences..." />}
        {error && <ErrorState message={error} onRetry={retry} />}
        {!loading && !error && (
          <FavouritesCardGrid
            properties={filteredFavourites}
            onRemove={handleRemove}
          />
        )}
      </FadeInItem>

      {/* Pagination */}
      <FadeInItem className="rounded-2xl overflow-hidden border border-gray-100 shadow-xs">
        <Pagination
          currentPage={currentPage}
          totalItems={filteredFavourites.length}
          perPage={6}
          itemLabel="curated listings"
          onPageChange={setCurrentPage}
          onPerPageChange={undefined}
        />
      </FadeInItem>
    </StaggerContainer>
  );
}

export default FavouritesPage;
