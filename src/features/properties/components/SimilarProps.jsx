import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PropCard from "./PropCard";
import { useFetch } from "../../../hooks/useFetch";
import { propertyService } from "../../../services/propertyService";
import { ErrorState, LoadingState } from "../../../components/shared/DataState";
import { useFavourites } from "../../../context/FavouritesContext";

function SimilarProps({ propertyId }) {
  const { isFavourite, toggleFavourite } = useFavourites();
  const {
    data: similarProperties,
    loading,
    error,
    retry,
  } = useFetch(() => propertyService.getSimilarProperties(propertyId), [propertyId]);

  const getCardProperty = (property) => ({
    ...property,
    isFavorite: isFavourite(property.id),
  });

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
          to="/"
          className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-secondary"
        >
          <span>View All</span>
          <ArrowRight size={16} />
        </Link>
      </div>

      {loading && <LoadingState message="Loading similar properties..." />}
      {error && <ErrorState message={error} onRetry={retry} />}
      {!loading && !error && similarProperties && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {similarProperties.map((property) => (
            <PropCard
              key={property.id}
              property={getCardProperty(property)}
              onToggleFavorite={toggleFavourite}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default SimilarProps;
