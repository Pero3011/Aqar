import {
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  SquarePen,
  XCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

function formatDate(dateValue) {
  if (!dateValue) return "N/A";
  const d = new Date(dateValue + "T00:00:00");
  if (Number.isNaN(d.getTime())) return String(dateValue);
  return d.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
}

function formatDateTime(dateValue) {
  if (!dateValue) return "N/A";
  const d = new Date(dateValue);
  if (Number.isNaN(d.getTime())) return String(dateValue);
  return d.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
}

const statusConfig = {
  Confirmed: { textClass: "text-emerald-800", dotClass: "bg-emerald-600" },
  Pending: { textClass: "text-amber-800", dotClass: "bg-amber-500" },
  Cancelled: { textClass: "text-red-700", dotClass: "bg-red-500" },
};

function AppointmentsCards({ appointment, onCancel, onEditNotes }) {
  const status = appointment.status || "Pending";
  const badge = statusConfig[status] || statusConfig.Pending;
  const canCancel = status === "Pending" || status === "Confirmed";
  const canEditNotes = status !== "Cancelled";

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 bg-white rounded-xl border border-gray-200/80 shadow-xs p-4">
      <div className="md:col-span-4 relative aspect-video rounded-lg overflow-hidden bg-gray-100 w-full h-full">
        <span className={"absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full text-xs font-semibold shadow-xs " + badge.textClass}>
          <span className={"w-2 h-2 rounded-full " + badge.dotClass} />
          <span>{status}</span>
        </span>

        <span className="absolute bottom-3 left-3 z-10 bg-primary/85 backdrop-blur-xs text-white text-[11px] font-medium px-2.5 py-1 rounded-md">
          Ref: #{String(appointment.id || "").slice(0, 8).toUpperCase()}
        </span>

        {appointment.propertyImgUrl ? (
          <img src={appointment.propertyImgUrl} alt={appointment.propertyTitle} className="h-full w-full object-cover rounded-lg" />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-sm text-subText">No image</div>
        )}
      </div>

      <div className="md:col-span-8 flex flex-col justify-between gap-4">
        <div>
          <section className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-primary leading-snug">{appointment.propertyTitle}</h2>
              <span className="inline-flex items-center gap-1 text-xs text-subText mt-0.5">
                <MapPin size={13} className="shrink-0" />
                <span>{appointment.propertyLocation || "Location unavailable"}</span>
              </span>
            </div>

            <div className="text-right shrink-0">
              <p className="text-lg font-bold text-primary">
                EGP {Number(appointment.propertyMonthlyPrice || 0).toLocaleString()}
                <span className="text-xs font-normal text-subText"> / month</span>
              </p>
            </div>
          </section>

          <section className="flex flex-col gap-2.5 mt-3">
            <div className="bg-neutral border border-gray-100 rounded-lg px-4 py-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] text-subText">
                  <Calendar size={12} className="shrink-0" />
                  <span>Preferred Date</span>
                </span>
                <h3 className="text-xs font-semibold text-primary mt-0.5">{formatDate(appointment.preferredDate)}</h3>
              </div>

              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] text-subText">
                  <Clock size={12} className="shrink-0" />
                  <span>Time Slot</span>
                </span>
                <h3 className="text-xs font-semibold text-primary mt-0.5">{appointment.timeSlot || "Not specified"}</h3>
              </div>
            </div>

            <div className="text-xs text-subText">
              <p>
                <span className="font-semibold text-primary">Notes: </span>
                <span>{appointment.notes ? '"' + appointment.notes + '"' : "No notes added."}</span>
              </p>
            </div>
          </section>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-gray-100">
          <span className="text-[11px] text-subText">Requested on {formatDateTime(appointment.createdAt)}</span>

          <div className="flex flex-wrap items-center gap-2">
            {canCancel && (
              <button
                type="button"
                onClick={() => onCancel?.(appointment)}
                className="text-xs font-semibold text-red-600 hover:text-red-700 px-2.5 py-1.5 rounded-lg hover:bg-red-50 transition-colors inline-flex items-center gap-1.5"
              >
                <XCircle size={13} />
                <span>Cancel Viewing</span>
              </button>
            )}
            {canEditNotes && (
              <button
                type="button"
                onClick={() => onEditNotes?.(appointment)}
                className="text-xs font-semibold text-primary bg-white border border-gray-200 hover:bg-neutral px-3 py-1.5 rounded-lg transition-colors inline-flex items-center gap-1.5"
              >
                <SquarePen size={13} />
                <span>Edit Notes</span>
              </button>
            )}
            <Link
              to={"/properties/" + appointment.propertyId}
              className="text-xs font-semibold text-[#6E4D00] bg-[#FDE08D] hover:bg-[#FCD36A] px-3.5 py-1.5 rounded-lg inline-flex items-center gap-1.5 transition-colors"
            >
              <span>View Property</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AppointmentsCards;
