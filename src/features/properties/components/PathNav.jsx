import { Link } from "react-router-dom";
import { ArrowLeft, ChevronRight } from "lucide-react";

function PathNav({ property }) {
  // The page may render before real property data arrives, so every field
  // below has a fallback. This keeps the breadcrumb readable instead of
  // showing "undefined" while the details are still loading.
  const safeProperty = property || {};

  const location = safeProperty.location || "";
  const locationParts = location
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);

  // Prefer explicit fields, then fall back to splitting "Zamalek, Cairo".
  const city = safeProperty.city || locationParts[1] || "Cairo";
  const neighborhood =
    safeProperty.neighborhood || locationParts[0] || "Zamalek";
  const title = safeProperty.title || "Property Details";

  // Building the trail as data keeps the JSX small and makes it easy to add
  // another level later (for example a compound or district name).
  const breadcrumbItems = [
    { label: "Properties", to: "/properties" },
    { label: city },
    { label: neighborhood },
    { label: title },
  ];

  return (
    <section aria-label="Property navigation" className="w-full">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Back link */}
        <Link
          to="/properties"
          className="inline-flex w-fit items-center gap-2 rounded-lg text-sm font-semibold text-primary transition-colors hover:text-secondary"
        >
          <ArrowLeft size={18} />
          <span>Back to Properties</span>
        </Link>

        {/* Breadcrumb trail */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-sm text-subText"
        >
          {breadcrumbItems.map((item, index) => {
            const isLastItem = index === breadcrumbItems.length - 1;

            return (
              <span
                key={`${item.label}-${index}`}
                className="flex items-center gap-1.5"
              >
                {item.to ? (
                  <Link
                    to={item.to}
                    className="transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isLastItem ? "page" : undefined}
                    className={
                      isLastItem
                        ? "max-w-55 truncate font-semibold text-primary sm:max-w-none"
                        : ""
                    }
                  >
                    {item.label}
                  </span>
                )}

                {/* Separators are skipped after the final crumb. */}
                {!isLastItem && (
                  <ChevronRight
                    size={14}
                    aria-hidden="true"
                    className="shrink-0 text-[#B0B4BC]"
                  />
                )}
              </span>
            );
          })}
        </nav>
      </div>
    </section>
  );
}

export default PathNav;
