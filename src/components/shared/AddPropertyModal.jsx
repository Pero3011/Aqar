import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  ImagePlus,
  Images,
  Rotate3d,
  Trash2,
  Upload,
} from "lucide-react";
import Modal from "./Modal";
import { propertyService } from "../../services/propertyService";

const PLACEHOLDER_IMAGE = "/images/property-placeholder.svg";

const initialForm = {
  title: "",
  description: "",
  city: "Cairo",
  neighborhood: "",
  monthlyPrice: "",
  bedrooms: "2",
  areaSqm: "",
  propertyStatus: "Available",
  tourPanoramaAlt: "",
};

const inputClass =
  "w-full px-3.5 py-2.5 rounded-xl bg-bgLight border border-transparent text-sm text-primary outline-none focus:border-primary/30 focus:bg-white transition placeholder:text-subText";

function createFileEntry(file) {
  return {
    id: `${file.name}-${file.size}-${file.lastModified}`,
    file,
    previewUrl: URL.createObjectURL(file),
  };
}

function revokeEntries(entries) {
  entries.forEach((entry) => {
    if (entry?.previewUrl) {
      URL.revokeObjectURL(entry.previewUrl);
    }
  });
}

function AddPropertyModal({ open, onClose, onCreated }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(initialForm);
  const [coverEntry, setCoverEntry] = useState(null);
  const [galleryEntries, setGalleryEntries] = useState([]);
  const [panoramaEntry, setPanoramaEntry] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const coverRef = useRef(null);
  const galleryRef = useRef([]);
  const panoramaRef = useRef(null);

  coverRef.current = coverEntry;
  galleryRef.current = galleryEntries;
  panoramaRef.current = panoramaEntry;

  useEffect(() => {
    if (open) {
      setStep(1);
      setForm(initialForm);
      setError("");
    } else {
      revokeEntries([coverRef.current, panoramaRef.current, ...galleryRef.current]);
      setCoverEntry(null);
      setGalleryEntries([]);
      setPanoramaEntry(null);
    }
  }, [open]);

  useEffect(() => {
    return () => {
      revokeEntries([coverRef.current, panoramaRef.current, ...galleryRef.current]);
    };
  }, []);

  const update = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const validateStepOne = () => {
    const title = form.title.trim();
    const description = form.description.trim();
    const city = form.city.trim();
    const neighborhood = form.neighborhood.trim();
    const monthlyPrice = Number(form.monthlyPrice);
    const bedrooms = Number(form.bedrooms);
    const areaSqm = Number(form.areaSqm);

    if (
      !title ||
      !description ||
      !city ||
      !neighborhood ||
      !Number.isFinite(monthlyPrice) ||
      monthlyPrice <= 0 ||
      !Number.isInteger(bedrooms) ||
      bedrooms < 0 ||
      !Number.isFinite(areaSqm) ||
      areaSqm <= 0
    ) {
      setError("Please fill in all required fields with valid values.");
      return false;
    }

    return true;
  };

  const handleNextStep = () => {
    setError("");
    if (validateStepOne()) {
      setStep(2);
    }
  };

  const handleCoverChange = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (coverEntry) revokeEntries([coverEntry]);
    setCoverEntry(createFileEntry(file));
    setError("");
  };

  const handleRemoveCover = () => {
    if (coverEntry) revokeEntries([coverEntry]);
    setCoverEntry(null);
  };

  const handleGalleryChange = (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    if (files.length === 0) return;

    setGalleryEntries((prev) => {
      const existingIds = new Set(prev.map((item) => item.id));
      const nextEntries = [...prev];
      for (const file of files) {
        const entry = createFileEntry(file);
        if (!existingIds.has(entry.id)) {
          existingIds.add(entry.id);
          nextEntries.push(entry);
        } else {
          URL.revokeObjectURL(entry.previewUrl);
        }
      }
      return nextEntries;
    });
    setError("");
  };

  const handleRemoveGalleryImage = (indexToRemove) => {
    setGalleryEntries((prev) => {
      const target = prev[indexToRemove];
      if (target) revokeEntries([target]);
      return prev.filter((_, idx) => idx !== indexToRemove);
    });
  };

  const handlePanoramaChange = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (panoramaEntry) revokeEntries([panoramaEntry]);
    setPanoramaEntry(createFileEntry(file));
    setError("");
  };

  const handleRemovePanorama = () => {
    if (panoramaEntry) revokeEntries([panoramaEntry]);
    setPanoramaEntry(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!validateStepOne()) {
      setStep(1);
      return;
    }

    try {
      setSubmitting(true);

      const [uploadedCoverUrl, uploadedGalleryUrls, uploadedPanoramaUrl] =
        await Promise.all([
          coverEntry
            ? propertyService.uploadPropertyImage(coverEntry.file)
            : Promise.resolve(PLACEHOLDER_IMAGE),
          galleryEntries.length > 0
            ? Promise.all(
                galleryEntries.map((entry) =>
                  propertyService.uploadPropertyImage(entry.file),
                ),
              )
            : Promise.resolve([]),
          panoramaEntry
            ? propertyService.uploadPropertyImage(panoramaEntry.file)
            : Promise.resolve(null),
        ]);

      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        city: form.city.trim(),
        neighborhood: form.neighborhood.trim(),
        monthlyPrice: Number(form.monthlyPrice),
        bedrooms: Number(form.bedrooms),
        areaSqm: Number(form.areaSqm),
        imgUrl: uploadedCoverUrl || PLACEHOLDER_IMAGE,
        propertyStatus: form.propertyStatus,
        galleryImages:
          uploadedGalleryUrls.length > 0 ? uploadedGalleryUrls : null,
        tourPanoramaUrl: uploadedPanoramaUrl || null,
        tourPanoramaAlt: form.tourPanoramaAlt.trim() || null,
      };

      const created = await propertyService.createProperty(payload);
      onCreated?.(created);
      onClose?.();
    } catch (err) {
      setError(err?.message || "Could not add the property. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      open={open}
      title="Add New Property"
      onClose={onClose}
      maxWidth="max-w-2xl"
    >
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 max-h-[80vh] overflow-y-auto pr-1"
      >
        <div className="flex items-center gap-2 pb-1">
          <div
            className={`flex-1 flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold transition ${
              step === 1
                ? "bg-[#7D5700]/10 border-[#7D5700]/30 text-[#7D5700]"
                : "bg-bgLight border-transparent text-subText"
            }`}
          >
            <span
              className={`w-5 h-5 rounded-full inline-flex items-center justify-center text-[11px] font-bold ${
                step === 1
                  ? "bg-[#7D5700] text-white"
                  : "bg-emerald-600 text-white"
              }`}
            >
              1
            </span>
            <span>Property Details</span>
          </div>

          <div
            className={`flex-1 flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold transition ${
              step === 2
                ? "bg-[#7D5700]/10 border-[#7D5700]/30 text-[#7D5700]"
                : "bg-bgLight border-transparent text-subText"
            }`}
          >
            <span
              className={`w-5 h-5 rounded-full inline-flex items-center justify-center text-[11px] font-bold ${
                step === 2 ? "bg-[#7D5700] text-white" : "bg-gray-300 text-white"
              }`}
            >
              2
            </span>
            <span>Gallery &amp; 360° Panorama</span>
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700"
          >
            {error}
          </p>
        )}

        {step === 1 ? (
          <>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="property-title" className="text-xs font-bold text-primary">
                Title *
              </label>
              <input
                id="property-title"
                type="text"
                required
                maxLength={150}
                value={form.title}
                onChange={update("title")}
                placeholder="e.g. Modern Nile View Penthouse"
                className={inputClass}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="property-description" className="text-xs font-bold text-primary">
                Description *
              </label>
              <textarea
                id="property-description"
                required
                rows={3}
                value={form.description}
                onChange={update("description")}
                placeholder="Highlight layout, amenities, view, and lease terms..."
                className={inputClass + " resize-none"}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="property-city" className="text-xs font-bold text-primary">
                  City *
                </label>
                <input
                  id="property-city"
                  type="text"
                  required
                  maxLength={100}
                  list="aqar-cities"
                  value={form.city}
                  onChange={update("city")}
                  placeholder="Cairo"
                  className={inputClass}
                />
                <datalist id="aqar-cities">
                  <option value="Cairo" />
                  <option value="Giza" />
                  <option value="Alexandria" />
                </datalist>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="property-neighborhood" className="text-xs font-bold text-primary">
                  Neighborhood *
                </label>
                <input
                  id="property-neighborhood"
                  type="text"
                  required
                  maxLength={100}
                  value={form.neighborhood}
                  onChange={update("neighborhood")}
                  placeholder="e.g. Zamalek"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="property-price" className="text-xs font-bold text-primary">
                  Monthly Price (EGP) *
                </label>
                <input
                  id="property-price"
                  type="number"
                  required
                  min={1}
                  step="1"
                  value={form.monthlyPrice}
                  onChange={update("monthlyPrice")}
                  placeholder="35000"
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="property-bedrooms" className="text-xs font-bold text-primary">
                  Bedrooms *
                </label>
                <input
                  id="property-bedrooms"
                  type="number"
                  required
                  min={0}
                  step="1"
                  value={form.bedrooms}
                  onChange={update("bedrooms")}
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="property-area" className="text-xs font-bold text-primary">
                  Area (m²) *
                </label>
                <input
                  id="property-area"
                  type="number"
                  required
                  min={0.1}
                  step="0.1"
                  value={form.areaSqm}
                  onChange={update("areaSqm")}
                  placeholder="165"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-start">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="property-image" className="text-xs font-bold text-primary">
                  Cover Image
                </label>
                <input
                  id="property-image"
                  type="file"
                  accept="image/*"
                  onChange={handleCoverChange}
                  className="sr-only"
                />
                {coverEntry ? (
                  <div className="flex items-center gap-2.5 p-2 rounded-xl bg-bgLight border border-gray-200">
                    <img
                      src={coverEntry.previewUrl}
                      alt="Cover preview"
                      className="w-12 h-10 rounded-lg object-cover bg-white shrink-0"
                    />
                    <span
                      className="text-xs text-primary truncate flex-1"
                      title={coverEntry.file.name}
                    >
                      {coverEntry.file.name}
                    </span>
                    <button
                      type="button"
                      onClick={handleRemoveCover}
                      aria-label="Remove cover image"
                      className="p-1.5 rounded-lg text-subText hover:text-rose-600 hover:bg-rose-50 transition"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ) : (
                  <label
                    htmlFor="property-image"
                    className="flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-bgLight border border-dashed border-gray-300 text-xs font-semibold text-primary hover:border-[#7D5700]/50 hover:bg-[#7D5700]/5 cursor-pointer transition"
                  >
                    <Upload size={15} className="text-[#7D5700]" />
                    <span>Upload Cover Image</span>
                  </label>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="property-status" className="text-xs font-bold text-primary">
                  Status *
                </label>
                <select
                  id="property-status"
                  value={form.propertyStatus}
                  onChange={update("propertyStatus")}
                  className={inputClass + " cursor-pointer"}
                >
                  <option value="Available">Available</option>
                  <option value="Rented">Rented</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-xs font-bold text-primary hover:bg-neutral"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleNextStep}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#7D5700] text-white text-xs font-bold hover:bg-[#996B00]"
              >
                <span>Next: Media &amp; Panorama</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="flex flex-col gap-2.5 p-3.5 rounded-2xl bg-bgLight/60 border border-gray-100">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="property-gallery-input"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-primary"
                >
                  <Images size={15} className="text-[#7D5700]" />
                  <span>Gallery Images</span>
                </label>
                <span className="text-[11px] font-medium text-subText">
                  {galleryEntries.length}{" "}
                  {galleryEntries.length === 1 ? "image" : "images"} selected
                </span>
              </div>

              <input
                id="property-gallery-input"
                type="file"
                accept="image/*"
                multiple
                onChange={handleGalleryChange}
                className="sr-only"
              />
              <label
                htmlFor="property-gallery-input"
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white border border-dashed border-gray-300 text-xs font-semibold text-primary hover:border-[#7D5700]/50 hover:bg-[#7D5700]/5 cursor-pointer transition"
              >
                <Upload size={15} className="text-[#7D5700]" />
                <span>Choose Gallery Images (multiple allowed)</span>
              </label>

              {galleryEntries.length > 0 ? (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {galleryEntries.map((entry, index) => (
                    <li
                      key={entry.id}
                      className="flex items-center gap-2.5 p-2 rounded-xl bg-white border border-gray-100"
                    >
                      <img
                        src={entry.previewUrl}
                        alt={`Gallery preview ${index + 1}`}
                        className="w-12 h-10 rounded-lg object-cover bg-bgLight shrink-0"
                      />
                      <span
                        className="text-xs text-primary truncate flex-1"
                        title={entry.file.name}
                      >
                        {entry.file.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveGalleryImage(index)}
                        aria-label={`Remove gallery image ${index + 1}`}
                        className="p-1.5 rounded-lg text-subText hover:text-rose-600 hover:bg-rose-50 transition"
                      >
                        <Trash2 size={14} />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/80 border border-dashed border-gray-200 text-xs text-subText">
                  <ImagePlus size={15} className="shrink-0" />
                  <span>Optional — if none are uploaded, the cover image will be used.</span>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-3 p-3.5 rounded-2xl bg-bgLight/60 border border-gray-100">
              <div className="flex items-center gap-1.5 text-xs font-bold text-primary">
                <Rotate3d size={15} className="text-[#7D5700]" />
                <span>360° Panorama Tour (Optional)</span>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="property-panorama-input" className="text-xs font-bold text-primary">
                  Panorama Image
                </label>
                <input
                  id="property-panorama-input"
                  type="file"
                  accept="image/*"
                  onChange={handlePanoramaChange}
                  className="sr-only"
                />
                {panoramaEntry ? (
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white border border-gray-200">
                      <img
                        src={panoramaEntry.previewUrl}
                        alt="Panorama thumbnail"
                        className="w-12 h-10 rounded-lg object-cover bg-bgLight shrink-0"
                      />
                      <span
                        className="text-xs text-primary truncate flex-1"
                        title={panoramaEntry.file.name}
                      >
                        {panoramaEntry.file.name}
                      </span>
                      <button
                        type="button"
                        onClick={handleRemovePanorama}
                        aria-label="Remove panorama image"
                        className="p-1.5 rounded-lg text-subText hover:text-rose-600 hover:bg-rose-50 transition"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <div className="rounded-xl overflow-hidden border border-gray-200 bg-white">
                      <img
                        src={panoramaEntry.previewUrl}
                        alt={form.tourPanoramaAlt.trim() || "Panorama preview"}
                        className="w-full h-28 object-cover"
                      />
                    </div>
                  </div>
                ) : (
                  <label
                    htmlFor="property-panorama-input"
                    className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white border border-dashed border-gray-300 text-xs font-semibold text-primary hover:border-[#7D5700]/50 hover:bg-[#7D5700]/5 cursor-pointer transition"
                  >
                    <Upload size={15} className="text-[#7D5700]" />
                    <span>Upload 360° Panorama Image</span>
                  </label>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="property-panorama-alt" className="text-xs font-bold text-primary">
                  Panorama Caption / Alt Text
                </label>
                <input
                  id="property-panorama-alt"
                  type="text"
                  maxLength={200}
                  value={form.tourPanoramaAlt}
                  onChange={update("tourPanoramaAlt")}
                  placeholder="e.g. Living room 360° view"
                  className={inputClass + " bg-white"}
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-gray-100">
              <button
                type="button"
                onClick={() => {
                  setError("");
                  setStep(1);
                }}
                disabled={submitting}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-xs font-bold text-primary hover:bg-neutral disabled:opacity-60"
              >
                <ArrowLeft size={15} />
                <span>Back</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={submitting}
                  className="px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-xs font-bold text-primary hover:bg-neutral disabled:opacity-60"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#7D5700] text-white text-xs font-bold hover:bg-[#996B00] disabled:opacity-60"
                >
                  <Building2 size={15} />
                  <span>{submitting ? "Uploading & Adding..." : "Add Property"}</span>
                </button>
              </div>
            </div>
          </>
        )}
      </form>
    </Modal>
  );
}

export default AddPropertyModal;
