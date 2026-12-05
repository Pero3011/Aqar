import { Fragment } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Heart, MapPin, Rotate3d } from "lucide-react";

function PropCard({ property, view = "grid", onToggleFavorite }) {
  // Pull the fields out once so the JSX below stays easy to scan.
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
    detailsPath,
  } = property;

  const isList = view === "list";
  const isAvailable = status === "Available";

  // --- Derived class names & labels -----------------------------------------
  // List view lays the card out horizontally; grid view keeps the default stack.
  const cardLayoutClass = isList ? "sm:flex-row" : "";

  // Sold/rented cards are dimmed slightly until hovered.
  const cardAvailabilityClass = isAvailable
    ? ""
    : "opacity-90 hover:opacity-100";

  const cardClassName = `group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:shadow-xl ${cardLayoutClass} ${cardAvailabilityClass}`;

  const mediaSizeClass = isList
    ? "aspect-16/10 sm:aspect-video sm:w-72 lg:w-80"
    : "aspect-16/10";

  const mediaClassName = `relative shrink-0 overflow-hidden bg-[#E7E8EB] ${mediaSizeClass}`;

  const statusTextClass = isAvailable ? "text-[#065F46]" : "text-subText";
  const statusBadgeClassName = `inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider shadow-sm backdrop-blur-md ${statusTextClass}`;

  const statusDotColorClass = isAvailable ? "bg-[#10B981]" : "bg-[#9CA3AF]";
  const statusDotClassName = `h-2 w-2 rounded-full ${statusDotColorClass}`;

  const favoriteColorClass = isFavorite
    ? "text-secondary"
    : "text-[#75777E] hover:text-secondary";

  const favoriteButtonClassName = `absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-md backdrop-blur-md transition-transform hover:scale-110 ${favoriteColorClass}`;

  const favoriteLabel = isFavorite
    ? "Remove from favorites"
    : "Save to favorites";

  // Filled heart when saved, outline when not.
  const heartFill = isFavorite ? "currentColor" : "none";

  // --- Event handlers -------------------------------------------------------
  const handleFavoriteClick = () => {
    onToggleFavorite(id);
  };

  return (
    <Link to="/properties/details">
      <article className={cardClassName}>
        {/* Media */}
        <div className={mediaClassName}>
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
            <span className={statusBadgeClassName}>
              <span className={statusDotClassName} />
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
            aria-label={favoriteLabel}
            aria-pressed={isFavorite}
            onClick={handleFavoriteClick}
            className={favoriteButtonClassName}
          >
            <Heart size={20} fill={heartFill} />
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
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-base font-semibold text-primary transition-colors group-hover:text-secondary">
                {title}
              </h3>

              {/* The arrow is a visual hint that this card opens a details page. */}
              {detailsPath && (
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-secondary transition-transform group-hover:translate-x-0.5"
                />
              )}
            </div>
          </div>

          {/* Specs */}
          <div className="flex items-center justify-between gap-2 rounded-lg bg-neutral/70 p-2.5 text-xs font-semibold text-subText">
            {specs.map((spec, index) => {
              const SpecIcon = spec.icon;
              const specLabel = spec.label;

              // Draw a divider between specs, but never before the first one.
              const showDivider = index > 0;

              return (
                <Fragment key={specLabel}>
                  {showDivider && (
                    <span className="h-4 w-px shrink-0 bg-gray-200" />
                  )}
                  <div className="flex min-w-0 items-center gap-1.5">
                    <SpecIcon size={18} className="shrink-0" />
                    <span className="truncate whitespace-nowrap">
                      {specLabel}
                    </span>
                  </div>
                </Fragment>
              );
            })}
          </div>
        </div>

        {/* Stretched link makes the whole card clickable. It sits above the
          content but below the favorite button (z-20), so saving still works. */}
        {detailsPath && (
          <Link
            to={detailsPath}
            aria-label={`View details for ${title}`}
            className="absolute inset-0 z-10 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-inset"
          />
        )}
      </article>
    </Link>
  );
}

export default PropCard;
