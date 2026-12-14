import { Heart } from "lucide-react";
import FavouritesCard from "./FavouritesCard";

function FavouritesCardGrid({ properties, onRemove }) {
  if (properties.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-xs p-12 flex flex-col items-center justify-center text-center gap-3">
        <div className="w-12 h-12 rounded-full bg-bgLight flex items-center justify-center text-subText">
          <Heart size={22} />
        </div>
        <h2 className="text-lg font-bold text-primary">
          No Saved Residences Found
        </h2>
        <p className="text-sm text-subText max-w-md">
          Try adjusting your search or district filter, or explore new listings
          to add them to your curated portfolio.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {properties.map((property) => (
        <FavouritesCard
          key={property.id}
          property={property}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
}

export default FavouritesCardGrid;
