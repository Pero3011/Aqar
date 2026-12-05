import { useState } from "react";
import { CheckCircle2, Heart } from "lucide-react";

const timeSlots = ["10:00 AM", "12:30 PM", "3:00 PM", "4:30 PM"];

// The date input needs a YYYY-MM-DD value. Building it by hand avoids the
// timezone shift that toISOString() can introduce near midnight.
function getTodayInputValue() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function BookingCard({ property }) {
  const safeProperty = property || {};
  const monthlyRent = safeProperty.price ?? 0;
  const locationLabel = safeProperty.neighborhood || "Aqar";
  const formattedRent = monthlyRent.toLocaleString("en-US");
  const todayInputValue = getTodayInputValue();

  // --- Favorites ------------------------------------------------------------
  const [isFavorite, setIsFavorite] = useState(false);

  // --- Viewing form state ---------------------------------------------------
  const [viewingDate, setViewingDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFavoriteToggle = () => {
    setIsFavorite((current) => !current);
  };

  // Editing the form after a successful request should hide the old
  // confirmation, otherwise it looks like the new values were already sent.
  const resetFeedback = () => {
    if (formError) {
      setFormError("");
    }

    if (isSubmitted) {
      setIsSubmitted(false);
    }
  };

  const handleDateChange = (event) => {
    setViewingDate(event.target.value);
    resetFeedback();
  };

  const handleSlotSelect = (slot) => {
    setSelectedSlot(slot);
    resetFeedback();
  };

  const handleNotesChange = (event) => {
    setNotes(event.target.value);
    resetFeedback();
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    let nextError = "";

    // Step 1: a date is mandatory.
    if (!viewingDate) {
      nextError = "Please choose a preferred date.";
    } else {
      const selectedDate = new Date(`${viewingDate}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      // Step 2: reject unreadable dates before comparing them.
      if (Number.isNaN(selectedDate.getTime())) {
        nextError = "That date could not be read. Please pick it again.";
      } else if (selectedDate < today) {
        // Step 3: past dates cannot be booked, even if the browser lets them
        // through by typing instead of using the calendar picker.
        nextError = "Please choose today or a future date.";
      } else if (!selectedSlot) {
        // Step 4: only ask for a slot once the date is valid.
        nextError = "Please select a time slot for your visit.";
      }
    }

    if (nextError) {
      setFormError(nextError);
      setIsSubmitted(false);
      return;
    }

    setFormError("");
    setIsSubmitted(true);
  };

  const inputClassName =
    "w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-primary placeholder:text-gray-400 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10";

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      {/* Price */}
      <p className="text-[10px] font-bold uppercase tracking-wider text-subText">
        Monthly Rent
      </p>
      <p className="mt-1 text-2xl font-bold text-secondary">
        EGP {formattedRent}
        <span className="ml-1 text-sm font-normal text-subText">/ month</span>
      </p>

      {/* Favorite toggle */}
      <button
        type="button"
        aria-pressed={isFavorite}
        onClick={handleFavoriteToggle}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-neutral px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-bgLight"
      >
        <Heart
          size={18}
          fill={isFavorite ? "currentColor" : "none"}
          className={isFavorite ? "text-secondary" : ""}
        />
        <span>{isFavorite ? "Saved to Favorites" : "Save to Favorites"}</span>
      </button>

      <div className="my-5 border-t border-gray-100" />

      {/* Viewing request form */}
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <h2 className="text-lg font-semibold text-primary">
          Schedule a Viewing
        </h2>

        <div>
          <label
            htmlFor="viewing-date"
            className="block text-sm font-semibold text-primary"
          >
            Preferred Date
          </label>
          <input
            id="viewing-date"
            type="date"
            min={todayInputValue}
            value={viewingDate}
            onChange={handleDateChange}
            className={`${inputClassName} mt-1.5`}
          />
        </div>

        <div>
          <span className="block text-sm font-semibold text-primary">
            Time Slot
          </span>

          <div className="mt-1.5 grid grid-cols-2 gap-2">
            {timeSlots.map((slot) => {
              const isActive = selectedSlot === slot;

              // Active slots use the dark navy brand color; the rest stay
              // light so the selected time is obvious at a glance.
              const slotClassName = `rounded-full border px-3 py-2 text-xs font-semibold transition-colors ${
                isActive
                  ? "border-primary bg-primary text-white"
                  : "border-gray-200 bg-white text-subText hover:border-primary/40 hover:text-primary"
              }`;

              return (
                <button
                  key={slot}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleSlotSelect(slot)}
                  className={slotClassName}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label
            htmlFor="viewing-notes"
            className="block text-sm font-semibold text-primary"
          >
            Notes
          </label>
          <textarea
            id="viewing-notes"
            rows={3}
            value={notes}
            onChange={handleNotesChange}
            placeholder="Any specific questions or requests..."
            className={`${inputClassName} mt-1.5 resize-none`}
          />
        </div>

        {formError && (
          <p role="alert" className="text-xs font-semibold text-red-600">
            {formError}
          </p>
        )}

        <button
          type="submit"
          className="w-full rounded-lg bg-[#F4BE5D] px-4 py-3 text-sm font-semibold text-[#271900] transition-colors hover:bg-[#FFDEAB]"
        >
          Request Viewing
        </button>

        {isSubmitted && (
          <p
            role="status"
            className="flex items-start gap-1.5 rounded-lg bg-[#ECFDF5] px-3 py-2.5 text-xs font-semibold text-[#065F46]"
          >
            <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
            <span>
              Viewing request sent! Our {locationLabel} concierge will confirm
              shortly.
            </span>
          </p>
        )}
      </form>
    </div>
  );
}

export default BookingCard;
