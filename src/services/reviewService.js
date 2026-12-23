import { apiRequest } from "./apiClient";

function formatReviewDate(dateValue) {
  if (!dateValue) return "";
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function mapReview(r) {
  return {
    id: r.reviewId ?? r.ReviewId ?? r.id,
    author: r.authorName ?? r.AuthorName ?? r.author ?? "Verified Visitor",
    rating: Number(r.rating ?? r.Rating ?? 0),
    text: r.comment ?? r.Comment ?? r.text ?? "",
    createdAt: r.createdAt ?? r.CreatedAt ?? null,
    date: formatReviewDate(r.createdAt ?? r.CreatedAt),
  };
}

export const reviewService = {
  async getPropertyReviews(propertyId) {
    if (!propertyId) {
      return { averageRating: 0, reviewCount: 0, canReview: false, reviews: [] };
    }
    const data = await apiRequest(
      "/properties/" + encodeURIComponent(propertyId) + "/reviews",
    );
    const reviewsRaw = data?.reviews ?? data?.Reviews ?? [];
    return {
      averageRating: Number(data?.averageRating ?? data?.AverageRating ?? 0),
      reviewCount: Number(data?.reviewCount ?? data?.ReviewCount ?? 0),
      canReview: Boolean(data?.canReview ?? data?.CanReview),
      reviews: Array.isArray(reviewsRaw) ? reviewsRaw.map(mapReview) : [],
    };
  },

  async createReview(propertyId, { rating, comment }) {
    const data = await apiRequest(
      "/properties/" + encodeURIComponent(propertyId) + "/reviews",
      {
        method: "POST",
        body: { rating, comment },
      },
    );
    return data ? mapReview(data) : null;
  },
};
