import { useEffect, useState } from "react";
import { CheckCircle2, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { useFavourites } from "../../../context/FavouritesContext";
import { appointmentService } from "../../../services/appointmentService";
import Modal from "../../../components/shared/Modal";

const timeSlots = ["10:00 AM", "12:30 PM", "3:00 PM", "4:30 PM"];

function getTodayInputValue() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

function BookingCard({ property }) {
  const safeProperty = property || {};
  const propertyId = safeProperty.id;
  const monthlyRent = safeProperty.price ?? 0;
  const locationLabel = safeProperty.neighborhood || "Aqar";
  const formattedRent = Number(monthlyRent).toLocaleString("en-US");
  const todayInputValue = getTodayInputValue();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { isFavourite, toggleFavourite } = useFavourites();

  const [viewingDate, setViewingDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookedSlots, setBookedSlots] = useState([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [modal, setModal] = useState({ open: false, type: "success", title: "", message: "" });

  const isFavorite = propertyId ? isFavourite(propertyId) : false;
  const hasPending = Boolean(safeProperty.hasPendingAppointment);
  const hasConfirmed = Boolean(safeProperty.hasConfirmedAppointment);

  useEffect(() => {
    let cancelled = false;
    async function loadSlots() {
      if (!propertyId || !viewingDate) {
        setBookedSlots([]);
        return;
      }
      try {
        setSlotsLoading(true);
        const slots = await appointmentService.getBookedSlots(propertyId, viewingDate);
        if (!cancelled) setBookedSlots(Array.isArray(slots) ? slots : []);
      } catch {
        if (!cancelled) setBookedSlots([]);
      } finally {
        if (!cancelled) setSlotsLoading(false);
      }
    }
    loadSlots();
    return () => { cancelled = true; };
  }, [propertyId, viewingDate]);

  // if selected slot becomes booked after date change, clear it
  useEffect(() => {
    if (selectedSlot && bookedSlots.includes(selectedSlot)) {
      setSelectedSlot("");
    }
  }, [bookedSlots, selectedSlot]);

  const handleFavoriteToggle = async () => {
    if (!propertyId) return;
    if (!isAuthenticated) {
      setModal({
        open: true,
        type: "info",
        title: "Sign in required",
        message: "Please sign in to save properties to your favorites.",
      });
      return;
    }
    const result = await toggleFavourite(propertyId);
    if (!result?.ok && result?.reason === "error") {
      setModal({
        open: true,
        type: "error",
        title: "Could not update favorites",
        message: result.error?.message || "Something went wrong. Please try again.",
      });
    }
  };

  const resetFeedback = () => {
    if (formError) setFormError("");
  };

  const handleDateChange = (event) => {
    setViewingDate(event.target.value);
    resetFeedback();
  };

  const handleSlotSelect = (slot) => {
    if (bookedSlots.includes(slot)) return;
    setSelectedSlot(slot);
    resetFeedback();
  };

  const handleNotesChange = (event) => {
    setNotes(event.target.value);
    resetFeedback();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!isAuthenticated) {
      setModal({
        open: true,
        type: "info",
        title: "Sign in required",
        message: "Please sign in to request a property viewing.",
      });
      return;
    }

    let nextError = "";
    if (!viewingDate) {
      nextError = "Please choose a preferred date.";
    } else {
      const selectedDate = new Date(viewingDate + "T00:00:00");
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (Number.isNaN(selectedDate.getTime())) {
        nextError = "That date could not be read. Please pick it again.";
      } else if (selectedDate < today) {
        nextError = "Please choose today or a future date.";
      } else if (!selectedSlot) {
        nextError = "Please select a time slot for your visit.";
      } else if (bookedSlots.includes(selectedSlot)) {
        nextError = "This time slot is already booked. Please choose another time.";
      }
    }

    if (nextError) {
      setFormError(nextError);
      return;
    }

    try {
      setIsSubmitting(true);
      setFormError("");
      await appointmentService.bookAppointment({
        propertyId,
        preferredDate: viewingDate,
        timeSlot: selectedSlot,
        notes: notes.trim() || null,
      });
      setModal({
        open: true,
        type: "success",
        title: "Viewing request sent",
        message: "Your viewing request for " + (safeProperty.title || "this property") + " was submitted. Our " + locationLabel + " concierge will confirm shortly.",
      });
      setSelectedSlot("");
      setNotes("");
      // refresh booked slots
      const slots = await appointmentService.getBookedSlots(propertyId, viewingDate);
      setBookedSlots(Array.isArray(slots) ? slots : []);
    } catch (err) {
      setModal({
        open: true,
        type: "error",
        title: "Could not request viewing",
        message: err?.message || "Something went wrong while booking your viewing.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClassName =
    "w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-primary placeholder:text-gray-400 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10";

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <p className="text-[10px] font-bold uppercase tracking-wider text-subText">Monthly Rent</p>
      <p className="mt-1 text-2xl font-bold text-secondary">
        EGP {formattedRent}
        <span className="ml-1 text-sm font-normal text-subText">/ month</span>
      </p>

      <button
        type="button"
        aria-pressed={isFavorite}
        onClick={handleFavoriteToggle}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-neutral px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-bgLight"
      >
        <Heart size={18} fill={isFavorite ? "currentColor" : "none"} className={isFavorite ? "text-secondary" : ""} />
        <span>{isFavorite ? "Saved to Favorites" : "Save to Favorites"}</span>
      </button>

      <div className="my-5 border-t border-gray-100" />

      {(hasPending || hasConfirmed) && (
        <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
          {hasPending ? "You already have a pending viewing request for this property." : "You already have a confirmed viewing for this property."}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <h2 className="text-lg font-semibold text-primary">Schedule a Viewing</h2>

        <div>
          <label htmlFor="viewing-date" className="block text-sm font-semibold text-primary">Preferred Date</label>
          <input id="viewing-date" type="date" min={todayInputValue} value={viewingDate} onChange={handleDateChange} className={inputClassName + " mt-1.5"} />
        </div>

        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="block text-sm font-semibold text-primary">Time Slot</span>
            {slotsLoading && <span className="text-[11px] text-subText">Checking availability...</span>}
          </div>

          <div className="mt-1.5 grid grid-cols-2 gap-2">
            {timeSlots.map((slot) => {
              const isActive = selectedSlot === slot;
              const isBooked = bookedSlots.includes(slot);
              const slotClassName = "rounded-full border px-3 py-2 text-xs font-semibold transition-colors " + (
                isBooked
                  ? "border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed"
                  : isActive
                    ? "border-primary bg-primary text-white"
                    : "border-gray-200 bg-white text-subText hover:border-primary/40 hover:text-primary"
              );

              return (
                <button key={slot} type="button" aria-pressed={isActive} disabled={isBooked} onClick={() => handleSlotSelect(slot)} className={slotClassName}>
                  {slot}{isBooked ? " (Booked)" : ""}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label htmlFor="viewing-notes" className="block text-sm font-semibold text-primary">Notes</label>
          <textarea id="viewing-notes" rows={3} value={notes} onChange={handleNotesChange} placeholder="Any specific questions or requests..." className={inputClassName + " mt-1.5 resize-none"} />
        </div>

        {formError && <p role="alert" className="text-xs font-semibold text-red-600">{formError}</p>}

        <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-[#F4BE5D] px-4 py-3 text-sm font-semibold text-[#271900] transition-colors hover:bg-[#FFDEAB] disabled:opacity-60 disabled:cursor-not-allowed">
          {isSubmitting ? "Sending Request..." : "Request Viewing"}
        </button>
      </form>

      <Modal
        open={modal.open}
        title={modal.title}
        onClose={() => setModal((m) => ({ ...m, open: false }))}
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <p className={"text-sm " + (modal.type === "error" ? "text-red-700" : "text-subText")}>{modal.message}</p>
          <div className="flex justify-end gap-2">
            {modal.type === "info" && !isAuthenticated ? (
              <>
                <button type="button" onClick={() => setModal((m) => ({ ...m, open: false }))} className="px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-subText hover:bg-neutral">Close</button>
                <button type="button" onClick={() => navigate("/auth")} className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-tertiary">Go to Sign In</button>
              </>
            ) : (
              <button type="button" onClick={() => setModal((m) => ({ ...m, open: false }))} className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-tertiary">OK</button>
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default BookingCard;
