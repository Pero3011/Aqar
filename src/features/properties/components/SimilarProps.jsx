import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BedDouble, Ruler } from "lucide-react";
import PropCard from "./PropCard";

// Static recommendations for now. This can come from the API later without
// changing the card markup below.
const similarProperties = [
  {
    id: 101,
    title: "Degla Garden Residence",
    location: "Maadi, Cairo",
    price: 32000,
    status: "Available",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDi9NsYhsTaq_MnZdnJw9EBqm3wqTUHoJK-4S4iAWtAo_5r3c2aL7WA7wfQQ7C3zOaABHe-wd5nkn9YcnU3i_LEK2kovhbhYK7VhNqi3_8o4dlewm3k0MMg_g_kl5CbJl84Qsro76BGrRQqAx73PdIzyh6qd__tQfj1v8MLizusv2Bmnj9rA5Fehcgk_bLu-hxm6jY_E_7LSYODvnDz8ukSiqDZLmbIB4ghlwM4f0o",
    imageAlt:
      "Bright modern apartment in Maadi Degla with green tree canopy views and warm parquet floors",
    specs: [
      { icon: BedDouble, label: "3 Beds" },
      { icon: Ruler, label: "195 m²" },
    ],
  },
  {
    id: 102,
    title: "Katameya Heights Duplex",
    location: "New Cairo, Cairo",
    price: 45000,
    status: "Available",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAfnt8Pp846ARturuQDmO5EBcZFObsKMha0oroeH_oN9Om4HFJpmzVa-w__QD4F7QFrARizW-sG_3OxUr253eq-K-LvX83FFdx9MSlRqukxWLaSK56yS6D5k9RYsTBeLlpLSKMPI3oLPtG2HOGbB1btSh4BEgbHgDDgyyLL2yx0IkMVx7ibYhW7uiUgEib9wtAwmPXJ72YTDJFpHJu8qyYZWcSmONwdfSxcf80VRs0",
    imageAlt:
      "Sleek duplex in New Cairo overlooking a landscaped golf course with a marble staircase",
    specs: [
      { icon: BedDouble, label: "4 Beds" },
      { icon: Ruler, label: "260 m²" },
    ],
  },
  {
    id: 103,
    title: "Gezira Club Corner Suite",
    location: "Zamalek, Cairo",
    price: 35000,
    status: "Rented",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAGGuquWTz-trXb_l4eYhhorDMwEPtnhpiI0tW5VmSGe5f0M3nZr7GxtExW7FP1qgt2cfGla8FBskxD_S81h7yawSZw43KpwjjLDWI_yiJM3UNsMAFrsVEb_uROxvmCq6Te5npDjLeQJIFFReT4J4eN59BAAedv4WW-AI83LF5l8DFApTpS0xfypsSsS-rzqpNzlmsQDVFScNolQ8oY3CI4xebOm63Xf7bp-5jXpng",
    imageAlt:
      "Classic-modern Zamalek corner apartment with high ceilings and tall French windows",
    specs: [
      { icon: BedDouble, label: "3 Beds" },
      { icon: Ruler, label: "205 m²" },
    ],
  },
];

function SimilarProps() {
  // Favorites are local to this row for now, matching how MatchingResults
  // keeps its own saved list until a real account store exists.
  const [favorites, setFavorites] = useState([]);

  const handleToggleFavorite = (id) => {
    setFavorites((current) => {
      const isSaved = current.includes(id);

      if (isSaved) {
        return current.filter((favoriteId) => favoriteId !== id);
      }

      return [...current, id];
    });
  };

  // Attach the current favorite state before handing each card its data.
  const getCardProperty = (property) => {
    const isFavorite = favorites.includes(property.id);

    return {
      ...property,
      isFavorite,
    };
  };

  return (
    <section aria-labelledby="similar-title" className="w-full">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-secondary">
            Curated Recommendations
          </p>
          <h2
            id="similar-title"
            className="mt-1 text-xl font-semibold text-primary sm:text-2xl"
          >
            Similar Properties
          </h2>
        </div>

        <Link
          to="/properties"
          className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-secondary"
        >
          <span>View All</span>
          <ArrowRight size={16} />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {similarProperties.map((property) => (
          <PropCard
            key={property.id}
            property={getCardProperty(property)}
            onToggleFavorite={handleToggleFavorite}
          />
        ))}
      </div>
    </section>
  );
}

export default SimilarProps;
