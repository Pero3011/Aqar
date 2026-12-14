import {
  ArrowRight,
  Bath,
  BedDouble,
  Calendar,
  Heart,
  MapPin,
  Ruler,
} from "lucide-react";
import { Link } from "react-router-dom";

function FavouritesCard({ property, onRemove }) {
  const isAvailable = property.status === "Available";

  return (
    <article className="bg-white rounded-2xl border border-gray-100 shadow-xs hover:shadow-md transition-shadow overflow-hidden flex flex-col">
      {/* Media */}
      <div className="relative aspect-16/10 bg-gray-100 overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover"
        />

        {/* Status Pill */}
        <span
          className={`absolute top-3 left-3 inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full text-[11px] font-semibold shadow-xs ${
            isAvailable ? "text-emerald-800" : "text-subText"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              isAvailable ? "bg-emerald-600" : "bg-gray-400"
            }`}
          />
          <span>{property.status}</span>
        </span>

        {/* Remove Favorite Button */}
        <button
          type="button"
          aria-label={`Remove ${property.title} from favourites`}
          onClick={() => onRemove?.(property.id)}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-primary/85 hover:bg-primary text-[#F4BE5D] flex items-center justify-center shadow-xs transition-transform hover:scale-105"
        >
          <Heart size={15} fill="currentColor" />
        </button>

        {/* Bottom Badges */}
        <span className="absolute bottom-3 left-3 bg-primary/85 backdrop-blur-xs text-white text-[10px] font-semibold px-2.5 py-1 rounded-md">
          Ref #{property.id}
        </span>

        <span className="absolute bottom-3 right-3 bg-primary/85 backdrop-blur-xs text-white text-[10px] font-semibold px-2.5 py-1 rounded-md">
          {property.badgeLocation}
        </span>
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col gap-3 flex-1 justify-between">
        <div>
          <p
            className={`text-lg font-bold ${
              isAvailable ? "text-[#7D5700]" : "text-primary"
            }`}
          >
            EGP {property.price.toLocaleString()}
            <span className="text-xs font-normal text-subText"> / month</span>
          </p>

          <h2 className="text-base font-bold text-primary mt-0.5 truncate">
            {property.title}
          </h2>

          <p className="inline-flex items-center gap-1 text-xs text-subText mt-0.5">
            <MapPin size={13} className="shrink-0" />
            <span>{property.location}</span>
          </p>
        </div>

        {/* Specs Box */}
        <div className="bg-neutral rounded-xl p-2.5 grid grid-cols-3 divide-x divide-gray-200 text-center">
          <div className="px-1">
            <div className="inline-flex items-center justify-center gap-1 text-xs font-bold text-primary">
              <BedDouble size={13} className="text-subText" />
              <span>{property.beds}</span>
            </div>
            <p className="text-[10px] text-subText mt-0.5">Bedrooms</p>
          </div>

          <div className="px-1">
            <div className="inline-flex items-center justify-center gap-1 text-xs font-bold text-primary">
              <Bath size={13} className="text-subText" />
              <span>{property.baths}</span>
            </div>
            <p className="text-[10px] text-subText mt-0.5">Baths</p>
          </div>

          <div className="px-1">
            <div className="inline-flex items-center justify-center gap-1 text-xs font-bold text-primary">
              <Ruler size={13} className="text-subText" />
              <span>{property.area} m²</span>
            </div>
            <p className="text-[10px] text-subText mt-0.5">Total Area</p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-2 pt-3 border-t border-gray-100 text-xs">
          <span className="inline-flex items-center gap-1.5 text-subText">
            <Calendar size={13} className="shrink-0" />
            <span>Saved on {property.savedOn}</span>
          </span>

          {isAvailable ? (
            <Link
              to={`/properties/${property.id}`}
              className="inline-flex items-center gap-1 font-bold text-primary hover:text-[#7D5700] transition-colors"
            >
              <span>View Details</span>
              <ArrowRight size={13} />
            </Link>
          ) : (
            <span className="italic text-subText">
              {property.availabilityNote}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default FavouritesCard;
