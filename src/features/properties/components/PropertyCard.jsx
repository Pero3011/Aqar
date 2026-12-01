import { Fragment } from "react";
import { Heart, MapPin, Rotate3d } from "lucide-react";

function PropertyCard({ property, view = "grid", onToggleFavorite }) {
  const {
    id,
    title,
    location,
    price,
    status,
    image,
    imageAlt,
    specs,
    isFavorite,
    tour3d,
  } = property;

  const isList = view === "list";
  const isAvailable = status === "Available";

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:shadow-xl ${
        isList ? "sm:flex-row" : ""
      } ${isAvailable ? "" : "opacity-90 hover:opacity-100"}`}
    >
      {/* Media */}
      <div
        className={`relative shrink-0 overflow-hidden bg-[#E7E8EB] ${
          isList
            ? "aspect-16/10 sm:aspect-video sm:w-72 lg:w-80"
            : "aspect-16/10"
        }`}
      >
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-primary/60 via-transparent to-transparent"
        />

        {/* Status & tour badges */}
        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider shadow-sm backdrop-blur-md ${
              isAvailable ? "text-[#065F46]" : "text-subText"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                isAvailable ? "bg-[#10B981]" : "bg-[#9CA3AF]"
              }`}
            />
            {status}
          </span>

          {tour3d && (
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
              <Rotate3d size={12} />
              3D Tour
            </span>
          )}
        </div>

        {/* Favorite */}
        <button
          type="button"
          aria-label={
            isFavorite ? "Remove from favorites" : "Save to favorites"
          }
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(id)}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-md backdrop-blur-md transition-transform hover:scale-110 ${
            isFavorite
              ? "text-secondary"
              : "text-[#75777E] hover:text-secondary"
          }`}
        >
          <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />
        </button>

        {/* Price */}
        <div className="absolute bottom-3 left-3">
          <p className="text-xl font-bold leading-none text-[#FFDEAB]">
            EGP {price.toLocaleString()}
            <span className="ml-1 text-sm font-normal text-slate-100/80">
              / month
            </span>
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div>
          <div className="mb-1 flex items-center gap-1 text-xs font-semibold text-subText">
            <MapPin size={16} className="shrink-0 text-secondary" />
            <span>{location}</span>
          </div>
          <h3 className="text-base font-semibold text-primary transition-colors group-hover:text-secondary">
            {title}
          </h3>
        </div>

        {/* Specs */}
        <div className="flex items-center justify-between gap-2 rounded-lg bg-neutral/70 p-2.5 text-xs font-semibold text-subText">
          {specs.map(({ icon: Icon, label }, index) => (
            <Fragment key={label}>
              {index > 0 && <span className="h-4 w-px shrink-0 bg-gray-200" />}
              <div className="flex min-w-0 items-center gap-1.5">
                <Icon size={18} className="shrink-0" />
                <span className="truncate whitespace-nowrap">{label}</span>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </article>
  );
}

export default PropertyCard;
