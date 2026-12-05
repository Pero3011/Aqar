import { BedDouble, Building2, MapPin, Ruler } from "lucide-react";

function PropInfo({ property }) {
  // The page can render before real data arrives, so every field gets a
  // readable fallback instead of showing "undefined" on screen.
  const safeProperty = property || {};

  const status = safeProperty.status || "Available";
  const reference = safeProperty.reference || "AQ-2026-084";
  const title = safeProperty.title || "Property Details";
  const location = safeProperty.location || "";
  const price = safeProperty.price ?? 0;
  const bedrooms = safeProperty.bedrooms ?? 0;
  const area = safeProperty.area ?? 0;
  const city = safeProperty.city || "";
  const neighborhood = safeProperty.neighborhood || "";
  const description = safeProperty.description || [];

  // The description may arrive as one string or an array of paragraphs.
  // Normalising it here keeps the JSX below simple.
  const descriptionParagraphs = Array.isArray(description)
    ? description
    : [description];

  // Keeping the spec strip in an array avoids repeating the same markup four
  // times and makes it easy to add another fact later (bathrooms, for example).
  const specs = [
    {
      id: "bedrooms",
      label: "Bedrooms",
      value: `${bedrooms} Bedrooms`,
      icon: BedDouble,
    },
    { id: "area", label: "Area", value: `${area} m²`, icon: Ruler },
    { id: "city", label: "City", value: city, icon: Building2 },
    {
      id: "neighborhood",
      label: "Neighborhood",
      value: neighborhood,
      icon: MapPin,
    },
  ];

  const formattedPrice = price.toLocaleString("en-US");

  return (
    <section
      aria-labelledby="property-title"
      className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
    >
      {/* Status and reference sit on the same row so the listing feels official. */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#ECFDF5] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#065F46]">
          <span className="h-2 w-2 rounded-full bg-[#10B981]" />
          {status}
        </span>

        <span className="text-[11px] font-bold uppercase tracking-wider text-subText">
          REF: #{reference}
        </span>
      </div>

      <h1
        id="property-title"
        className="mt-4 text-2xl font-bold text-primary sm:text-3xl"
      >
        {title}
      </h1>

      <div className="mt-3 flex flex-col gap-3 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-1.5 text-sm font-medium text-subText">
          <MapPin size={18} className="shrink-0 text-secondary" />
          <span>{location}</span>
        </p>

        <p className="text-2xl font-bold text-secondary">
          EGP {formattedPrice}
          <span className="ml-1 text-sm font-normal text-subText">/ month</span>
        </p>
      </div>

      {/* Four quick facts. On mobile they stack into two columns to stay legible. */}
      <div className="grid grid-cols-2 gap-3 rounded-xl bg-neutral p-4 sm:grid-cols-4">
        {specs.map((spec) => {
          const SpecIcon = spec.icon;

          return (
            <div key={spec.id} className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-primary shadow-sm">
                <SpecIcon size={18} />
              </span>

              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-subText">
                  {spec.label}
                </p>
                <p className="truncate text-sm font-semibold text-primary">
                  {spec.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="my-6 border-t border-gray-100" />

      {/* The description lives here because it is the same listing story as
          the facts above; splitting it into another card added unnecessary
          visual noise. */}
      <h2 className="text-xl font-semibold text-primary">
        About This Residence
      </h2>

      <div className="mt-4 space-y-4 text-sm leading-7 text-subText">
        {descriptionParagraphs.map((paragraph, index) => (
          // The copy is static for now, so the index is a safe list key.
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}

export default PropInfo;
