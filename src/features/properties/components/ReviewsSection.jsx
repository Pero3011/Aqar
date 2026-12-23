import { useEffect, useState } from "react";
import { CheckCircle2, Info, Star } from "lucide-react";
import { reviewService } from "../../../services/reviewService";

const starValues = [1, 2, 3, 4, 5];

// Small reusable row of stars used by both the review list and the form.
function RatingStars({ rating }) {
  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={`${rating} out of 5 stars`}
    >
      {starValues.map((value) => {
        const isFilled = value <= rating;

        return (
          <Star
            key={value}
            size={16}
            aria-hidden="true"
            className={isFilled ? "text-secondary" : "text-[#C4C6CE]"}
            fill={isFilled ? "currentColor" : "none"}
          />
        );
      })}
    </div>
  );
}

function ReviewsSection({
  propertyId,
  reviews: initialReviews = [],
  averageRating: initialAverageRating = 0,
  reviewCount: initialReviewCount = 0,
}) {
  // --- Loaded reviews state -------------------------------------------------
  const [reviews, setReviews] = useState(initialReviews);
  const [averageRating, setAverageRating] = useState(initialAverageRating);
  const [reviewCount, setReviewCount] = useState(initialReviewCount);
  const [loadingReviews, setLoadingReviews] = useState(Boolean(propertyId));

  // --- Write-a-review state -------------------------------------------------
  const [selectedRating, setSelectedRating] = useState(0);
  const [comment, setComment] = useState("");
  const [ratingError, setRatingError] = useState("");
  const [commentError, setCommentError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    if (!propertyId) return;

    let cancelled = false;
    setLoadingReviews(true);

    reviewService
      .getPropertyReviews(propertyId)
      .then((data) => {
        if (cancelled) return;
        setReviews(data.reviews);
        setAverageRating(data.averageRating);
        setReviewCount(data.reviewCount);
      })
      .catch(() => {
        // Keep initial props if fetching fails silently.
      })
      .finally(() => {
        if (!cancelled) setLoadingReviews(false);
      });

    return () => {
      cancelled = true;
    };
  }, [propertyId]);

  const handleRatingSelect = (value) => {
    setSelectedRating(value);

    // Clear the old error as soon as the user fixes the field, otherwise the
    // message lingers and makes the form feel broken.
    if (ratingError) {
      setRatingError("");
    }

    if (submitError) {
      setSubmitError("");
    }

    if (successMessage) {
      setSuccessMessage("");
    }
  };

  const handleCommentChange = (event) => {
    setComment(event.target.value);

    if (commentError) {
      setCommentError("");
    }

    if (submitError) {
      setSubmitError("");
    }

    if (successMessage) {
      setSuccessMessage("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Validate both fields before submitting. Keeping the two errors in
    // separate variables lets us point at the exact field that needs attention.
    let nextRatingError = "";
    let nextCommentError = "";

    if (selectedRating === 0) {
      nextRatingError = "Please select a star rating before submitting.";
    }

    const trimmedComment = comment.trim();

    // Short comments are rarely useful, so require a few words of context.
    if (trimmedComment.length < 10) {
      nextCommentError =
        "Please write at least 10 characters about your experience.";
    }

    setRatingError(nextRatingError);
    setCommentError(nextCommentError);
    setSubmitError("");

    if (nextRatingError || nextCommentError) {
      setSuccessMessage("");
      return;
    }

    if (!propertyId) {
      setSubmitError("Property information is unavailable.");
      return;
    }

    try {
      setSubmitting(true);
      const created = await reviewService.createReview(propertyId, {
        rating: selectedRating,
        comment: trimmedComment,
      });

      try {
        const refreshed = await reviewService.getPropertyReviews(propertyId);
        setReviews(refreshed.reviews);
        setAverageRating(refreshed.averageRating);
        setReviewCount(refreshed.reviewCount);
      } catch {
        if (created) {
          setReviews((prev) => [created, ...prev]);
          setReviewCount((prev) => prev + 1);
        }
      }

      setSuccessMessage("Thank you! Your review has been published.");
      setSelectedRating(0);
      setComment("");
    } catch (err) {
      setSuccessMessage("");
      setSubmitError(
        err?.status === 401
          ? "Please sign in to submit a review."
          : err?.message || "Could not submit your review. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClassName =
    "w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-primary placeholder:text-gray-400 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10";

  return (
    <section
      aria-labelledby="reviews-title"
      className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
    >
      {/* Header + average rating pill */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 id="reviews-title" className="text-xl font-semibold text-primary">
            Resident &amp; Viewing Reviews
          </h2>
          <p className="mt-1 text-sm text-subText">
            Verified feedback from past tenants and confirmed visitors
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[#FFF4DC] px-3 py-1.5">
          <Star size={18} className="text-secondary" fill="currentColor" />
          <span className="text-sm font-bold text-[#7D5700]">
            {Number(averageRating || 0).toFixed(1)}
          </span>
          <span className="text-xs font-semibold text-[#8A6A2F]">
            ({reviewCount} {reviewCount === 1 ? "review" : "reviews"})
          </span>
        </div>
      </div>

      {/* Review list */}
      <div className="mt-5 space-y-3">
        {loadingReviews && reviews.length === 0 ? (
          <p className="text-sm text-subText">Loading reviews...</p>
        ) : reviews.length === 0 ? (
          <p className="rounded-xl bg-neutral p-4 text-sm text-subText">
            No reviews yet. Confirmed visitors can be the first to share their
            experience.
          </p>
        ) : (
          reviews.map((review) => (
            <article key={review.id} className="rounded-xl bg-neutral p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-primary">
                  {review.author}
                </h3>
                <span className="text-xs text-subText">{review.date}</span>
              </div>

              <div className="mt-1.5">
                <RatingStars rating={review.rating} />
              </div>

              <p className="mt-2 text-sm leading-6 text-subText">
                {review.text}
              </p>
            </article>
          ))
        )}
      </div>

      {/* Write-a-review box */}
      <div className="mt-6 rounded-xl bg-bgLight p-5">
        <h3 className="text-base font-semibold text-primary">Write a Review</h3>

        <div className="mt-2 flex items-start gap-2 text-xs leading-5 text-subText">
          <Info size={16} className="mt-0.5 shrink-0 text-secondary" />
          <p>
            Reviews are only enabled for clients with a{" "}
            <span className="font-semibold text-primary">Confirmed</span>{" "}
            viewing for this property.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
          <div>
            <span className="block text-sm font-semibold text-primary">
              Your Rating
            </span>

            <div className="mt-1.5 flex items-center gap-1">
              {starValues.map((value) => {
                const isActive = value <= selectedRating;

                return (
                  <button
                    key={value}
                    type="button"
                    aria-label={`Rate ${value} out of 5`}
                    aria-pressed={value === selectedRating}
                    onClick={() => handleRatingSelect(value)}
                    className="rounded p-0.5 transition-transform hover:scale-110"
                  >
                    <Star
                      size={26}
                      className={
                        isActive ? "text-secondary" : "text-[#C4C6CE]"
                      }
                      fill={isActive ? "currentColor" : "none"}
                    />
                  </button>
                );
              })}
            </div>

            {ratingError && (
              <p className="mt-1.5 text-xs font-semibold text-red-600">
                {ratingError}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="review-comment"
              className="block text-sm font-semibold text-primary"
            >
              Your Experience
            </label>

            <textarea
              id="review-comment"
              rows={4}
              value={comment}
              onChange={handleCommentChange}
              placeholder="Share your thoughts about the property, location, and viewing experience..."
              className={`${inputClassName} mt-1.5 resize-none`}
            />

            {commentError && (
              <p className="mt-1.5 text-xs font-semibold text-red-600">
                {commentError}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-tertiary disabled:opacity-60 sm:w-auto"
          >
            {submitting ? "Submitting..." : "Submit Review"}
          </button>

          {submitError && (
            <p role="alert" className="text-xs font-semibold text-red-600">
              {submitError}
            </p>
          )}

          {successMessage && (
            <p
              role="status"
              className="flex items-center gap-1.5 text-xs font-semibold text-[#065F46]"
            >
              <CheckCircle2 size={16} className="shrink-0" />
              <span>{successMessage}</span>
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default ReviewsSection;
