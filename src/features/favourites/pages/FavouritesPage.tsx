import { Bookmark, Eye, Heart } from "lucide-react";
import { useState } from "react";
import {
  FadeInItem,
  StaggerContainer,
} from "../../../components/shared/PageMotion";
import Pagination from "../../../components/shared/Pagination";
import FavouritesFilterBar from "../components/FavouritesFilterBar";
import FavouritesCardGrid from "../components/FavouritesCardGrid";

const initialFavourites = [
  {
    id: "AQ-9421",
    title: "Modern Nile View Penthouse",
    location: "Zamalek, Cairo",
    district: "Cairo",
    badgeLocation: "Zamalek",
    price: 38000,
    beds: 3,
    baths: 2.5,
    area: 220,
    status: "Available",
    savedOn: "Feb 12, 2025",
    image:
      "https://media.istockphoto.com/id/2155879454/photo/this-is-an-exterior-photo-of-a-home-for-sale-in-beverly-hills-ca.jpg?s=612x612&w=0&k=20&c=uSKacMQvmaYX5Pf5Br7pUfErYQbNt_UWXRTjfwrdSDQ=",
  },
  {
    id: "AQ-8051",
    title: "Katameya Heights Duplex",
    location: "New Cairo, Cairo",
    district: "Cairo",
    badgeLocation: "Fifth Settlement",
    price: 45000,
    beds: 4,
    baths: 4,
    area: 260,
    status: "Available",
    savedOn: "Feb 08, 2025",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrTCFoUxDd36DzbsmY72-GE6SITNtOOwqQqEkq5A3amNAUM4WpfOcFSls&s=10",
  },
  {
    id: "AQ-7319",
    title: "Degla Garden Residence",
    location: "Maadi, Cairo",
    district: "Cairo",
    badgeLocation: "Maadi",
    price: 32000,
    beds: 3,
    baths: 2,
    area: 195,
    status: "Available",
    savedOn: "Jan 29, 2025",
    image:
      "https://media.istockphoto.com/id/2155879454/photo/this-is-an-exterior-photo-of-a-home-for-sale-in-beverly-hills-ca.jpg?s=612x612&w=0&k=20&c=uSKacMQvmaYX5Pf5Br7pUfErYQbNt_UWXRTjfwrdSDQ=",
  },
  {
    id: "AQ-6210",
    title: "Contemporary Furnished Flat",
    location: "Degla, Maadi",
    district: "Cairo",
    badgeLocation: "Degla",
    price: 18500,
    beds: 2,
    baths: 2,
    area: 140,
    status: "Rented",
    availabilityNote: "Available from May",
    savedOn: "Jan 15, 2025",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrTCFoUxDd36DzbsmY72-GE6SITNtOOwqQqEkq5A3amNAUM4WpfOcFSls&s=10",
  },
  {
    id: "AQ-5540",
    title: "Gleem Waterfront Panoramic Flat",
    location: "San Stefano, Alexandria",
    district: "Alexandria",
    badgeLocation: "Waterfront",
    price: 30000,
    beds: 3,
    baths: 3,
    area: 210,
    status: "Available",
    savedOn: "Jan 04, 2025",
    image:
      "https://media.istockphoto.com/id/2155879454/photo/this-is-an-exterior-photo-of-a-home-for-sale-in-beverly-hills-ca.jpg?s=612x612&w=0&k=20&c=uSKacMQvmaYX5Pf5Br7pUfErYQbNt_UWXRTjfwrdSDQ=",
  },
  {
    id: "AQ-4188",
    title: "Boutique Compound Residence",
    location: "Sheikh Zayed, Giza",
    district: "Giza",
    badgeLocation: "West Town",
    price: 22000,
    beds: 3,
    baths: 2,
    area: 185,
    status: "Available",
    savedOn: "Dec 28, 2024",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrTCFoUxDd36DzbsmY72-GE6SITNtOOwqQqEkq5A3amNAUM4WpfOcFSls&s=10",
  },
];

function FavouritesPage() {
  const [favourites, setFavourites] = useState(initialFavourites);
  const [search, setSearch] = useState("");
  const [activeDistrict, setActiveDistrict] = useState("All Districts");
  const [sortBy, setSortBy] = useState("newest");
  const [showEmptyPreview, setShowEmptyPreview] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const handleRemove = (id: string) => {
    setFavourites((prev) => prev.filter((item) => item.id !== id));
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
          onSearchChange={(val: string) => {
            setSearch(val);
            setCurrentPage(1);
          }}
          activeDistrict={activeDistrict}
          onDistrictChange={(val: string) => {
            setActiveDistrict(val);
            setCurrentPage(1);
          }}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />
      </FadeInItem>

      {/* Cards Grid */}
      <FadeInItem>
        <FavouritesCardGrid
          properties={filteredFavourites}
          onRemove={handleRemove}
        />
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
