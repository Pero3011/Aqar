import { Link, useParams } from "react-router-dom";
import PathNav from "../components/PathNav";
import Gallery from "../components/Gallery";
import PropInfo from "../components/PropInfo";
import ReviewsSection from "../components/ReviewsSection";
import BookingCard from "../components/BookingCard";
import SimilarProps from "../components/SimilarProps";
import {
  FadeInItem,
  StaggerContainer,
} from "../../../components/shared/PageMotion";
import { useFetch } from "../../../hooks/useFetch";
import { propertyService } from "../../../services/propertyService";
import { ErrorState, LoadingState } from "../../../components/shared/DataState";

function DetailsPage() {
  const { id } = useParams();
  const {
    data: property,
    loading,
    error,
    retry,
  } = useFetch(() => propertyService.getPropertyById(id), [id]);

  if (loading) {
    return (
      <div className="mx-auto w-full max-w-7xl py-8">
        <LoadingState message="Loading property details..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto w-full max-w-7xl py-8">
        <ErrorState message={error} onRetry={retry} />
      </div>
    );
  }

  if (!property) {
    return (
      <div className="mx-auto flex min-h-[60vh] w-full max-w-3xl flex-col items-center justify-center gap-4 px-4 text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-[#7D5700]">
          Listing Unavailable
        </span>
        <h1 className="text-3xl font-bold text-primary">Property Not Found</h1>
        <p className="text-sm text-subText">
          {"We couldn't find a residence matching ID \"" + id + "\"."}
        </p>
        <Link
          to="/"
          className="mt-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-tertiary"
        >
          Back to Properties
        </Link>
      </div>
    );
  }

  return (
    <StaggerContainer
      stagger={0.1}
      className="mx-auto w-full max-w-7xl space-y-6"
    >
      <FadeInItem>
        <PathNav property={property} />
      </FadeInItem>

      <FadeInItem>
        <Gallery
          images={property.galleryImages}
          panoramaImage={property.tourPanorama}
          panoramaAlt={property.tourPanoramaAlt}
        />
      </FadeInItem>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="flex min-w-0 flex-col gap-6 lg:col-span-8">
          <FadeInItem>
            <PropInfo property={property} />
          </FadeInItem>

          <FadeInItem>
            <ReviewsSection
              propertyId={property.id}
              reviews={property.reviews || []}
              averageRating={property.rating}
              reviewCount={property.reviewCount}
            />
          </FadeInItem>
        </div>

        <aside className="lg:sticky lg:top-6 lg:col-span-4">
          <FadeInItem>
            <BookingCard property={property} />
          </FadeInItem>
        </aside>
      </div>

      <FadeInItem>
        <SimilarProps propertyId={property.id} />
      </FadeInItem>
    </StaggerContainer>
  );
}

export default DetailsPage;
