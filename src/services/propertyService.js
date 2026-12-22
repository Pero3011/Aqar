import { BedDouble, Ruler } from "lucide-react";
import { apiRequest } from "./apiClient";

function normalizeStatus(status) {
  return status === "Rented" ? "Rented" : "Available";
}

function daysAgo(dateValue) {
  const created = new Date(dateValue);
  if (Number.isNaN(created.getTime())) return 0;
  const diffMs = Date.now() - created.getTime();
  return Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
}

function buildSpecs(p) {
  const specs = [];
  if (p.bedrooms != null) specs.push({ icon: BedDouble, label: p.bedrooms + " Bed" + (p.bedrooms === 1 ? "" : "s") });
  if (p.areaSqm != null) specs.push({ icon: Ruler, label: p.areaSqm + " m²" });
  return specs;
}

function makeReference(id) {
  const raw = String(id || "").replace(/-/g, "").slice(0, 8).toUpperCase();
  return raw ? "AQ-" + raw : "AQ-LISTING";
}

export function mapPropertySummary(p) {
  const id = p.propertyId ?? p.PropertyId ?? p.id;
  const city = p.city ?? p.City ?? "";
  const neighborhood = p.neighborhood ?? p.Neighborhood ?? "";
  const location = [neighborhood, city].filter(Boolean).join(", ");
  const price = Number(p.monthlyPrice ?? p.MonthlyPrice ?? p.price ?? 0);
  const bedrooms = p.bedrooms ?? p.Bedrooms ?? 0;
  const area = p.areaSqm ?? p.AreaSqm ?? p.area ?? 0;
  const image = (p.imgUrl ?? p.ImgUrl ?? p.image ?? "") || "/images/property-placeholder.svg";
  const status = normalizeStatus(p.propertyStatus ?? p.PropertyStatus ?? p.status);
  const createdAt = p.createdAt ?? p.CreatedAt ?? null;

  return {
    id,
    reference: p.reference ?? makeReference(id),
    title: p.title ?? p.Title ?? "Untitled Property",
    description: p.description ?? p.Description ?? "",
    city,
    neighborhood,
    location,
    price,
    status,
    tour3d: Boolean(p.tourPanoramaUrl ?? p.TourPanoramaUrl ?? p.tour3d),
    listedDaysAgo: createdAt ? daysAgo(createdAt) : (p.listedDaysAgo ?? 0),
    bedrooms,
    baths: p.baths ?? p.Baths ?? 0,
    area,
    rating: Number(p.averageRating ?? p.AverageRating ?? p.rating ?? 0),
    reviewCount: Number(p.reviewCount ?? p.ReviewCount ?? 0),
    image,
    imageAlt: p.imageAlt ?? (p.title ?? p.Title ?? "Property image"),
    specs: p.specs ?? buildSpecs({ bedrooms, areaSqm: area }),
    createdAt,
  };
}

export function mapPropertyDetails(p) {
  const base = mapPropertySummary(p);
  const galleryImagesRaw = p.galleryImages ?? p.GalleryImages ?? [];
  const galleryImages = Array.isArray(galleryImagesRaw)
    ? galleryImagesRaw.filter(Boolean).map((src, i) => ({
        src,
        alt: base.title + " photo " + (i + 1),
      }))
    : [];

  const finalGallery = galleryImages.length > 0
    ? galleryImages
    : (base.image ? [{ src: base.image, alt: base.imageAlt }] : []);

  return {
    ...base,
    description: p.description ?? p.Description ?? "",
    galleryImages: finalGallery,
    tourPanorama: p.tourPanoramaUrl ?? p.TourPanoramaUrl ?? "",
    tourPanoramaAlt: p.tourPanoramaAlt ?? p.TourPanoramaAlt ?? base.title + " 360 tour",
    isFavorite: Boolean(p.isFavorite ?? p.IsFavorite),
    hasPendingAppointment: Boolean(p.hasPendingAppointment ?? p.HasPendingAppointment),
    hasConfirmedAppointment: Boolean(p.hasConfirmedAppointment ?? p.HasConfirmedAppointment),
  };
}

export const propertyService = {
  async getProperties() {
    // Fetch without server-side filters; frontend handles filter/sort/pagination.
    try {
      const data = await apiRequest("/Property/GetProperties");
      const list = Array.isArray(data) ? data : [];
      return list.map(mapPropertySummary);
    } catch (err) {
      if (err?.status === 404) return [];
      throw err;
    }
  },

  async getPropertyById(id) {
    try {
      const data = await apiRequest("/Property/" + encodeURIComponent(id));
      return data ? mapPropertyDetails(data) : null;
    } catch (err) {
      if (err?.status === 404) return null;
      throw err;
    }
  },

  async getSimilarProperties(id) {
    if (!id) return [];
    try {
      const data = await apiRequest("/Property/" + encodeURIComponent(id) + "/similar");
      const list = Array.isArray(data) ? data : [];
      return list.map(mapPropertySummary);
    } catch (err) {
      if (err?.status === 404) return [];
      throw err;
    }
  },

  async getInventoryProperties() {
    const data = await apiRequest("/Inventory/properties");
    const list = Array.isArray(data) ? data : [];
    return list.map(mapPropertySummary);
  },

  async updateInventoryPropertyStatus(id, status) {
    return apiRequest("/Inventory/properties/" + encodeURIComponent(id) + "/status", {
      method: "PATCH",
      body: { propertyId: id, propertyStatus: status },
    });
  },

  async uploadPropertyImage(file) {
    const formData = new FormData();
    formData.append("file", file);
    const data = await apiRequest("/Property/upload-image", {
      method: "POST",
      body: formData,
    });
    return data?.url ?? "";
  },

  async createProperty(payload) {
    const data = await apiRequest("/Property/addProperty", {
      method: "POST",
      body: payload,
    });
    return data ? mapPropertySummary(data) : null;
  },
};
