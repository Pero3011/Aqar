import {
  ArrowRight,
  Calendar,
  Check,
  CheckSquare,
  Clock,
  IdCard,
  Info,
  MapPin,
  RotateCcw,
  ShieldCheck,
  SquarePen,
  Star,
  XCircle,
} from "lucide-react";

const statusBadgeConfig = {
  Confirmed: {
    textClass: "text-emerald-800",
    dotClass: "bg-emerald-600",
    icon: null,
  },
  "Confirmed (Completed)": {
    textClass: "text-emerald-800",
    dotClass: null,
    icon: Check,
  },
  "Pending Verification": {
    textClass: "text-amber-800",
    dotClass: "bg-amber-500",
    icon: null,
  },
  "Confirmed & Reviewed": {
    textClass: "text-teal-800",
    dotClass: null,
    icon: ShieldCheck,
  },
  Cancelled: {
    textClass: "text-red-700",
    dotClass: "bg-red-500",
    icon: null,
  },
};

function getActionButtonStyle(action, isLastAction) {
  if (action === "Cancel Viewing" || action === "Cancel Request") {
    return "text-xs font-semibold text-red-600 hover:text-red-700 px-2.5 py-1.5 rounded-lg hover:bg-red-50 transition-colors";
  }

  if (action === "Remove from History") {
    return "text-xs font-medium text-subText hover:text-primary px-2.5 py-1.5 rounded-lg hover:bg-neutral transition-colors";
  }

  if (action === "Write a Review") {
    return "text-xs font-semibold text-white bg-[#8C6214] hover:bg-[#73500F] px-3.5 py-1.5 rounded-lg inline-flex items-center gap-1.5 transition-colors";
  }

  if (
    action === "Re-book Viewing" ||
    (action === "View Property" && isLastAction)
  ) {
    return "text-xs font-semibold text-[#6E4D00] bg-[#FDE08D] hover:bg-[#FCD36A] px-3.5 py-1.5 rounded-lg inline-flex items-center gap-1.5 transition-colors";
  }

  return "text-xs font-semibold text-primary bg-white border border-gray-200 hover:bg-neutral px-3 py-1.5 rounded-lg transition-colors";
}

function AppointmentsCards({
  reference,
  title,
  location,
  price,
  priceUnit,
  propertyDetails,
  status,
  image,
  appointment,
  review,
  cancellation,
  actions = ["Cancel Viewing", "View Details", "View Property"],
}) {
  const badge = statusBadgeConfig[status] ?? statusBadgeConfig.Confirmed;
  const BadgeIcon = badge.icon;

  const isCompleted = status === "Confirmed (Completed)";
  const isPending = status === "Pending Verification";
  const isCancelled = status === "Cancelled";

  const dateLabel = isCompleted
    ? "Conducted Date"
    : isPending
      ? "Requested Date"
      : "Preferred Date";

  const timeLabel = isCompleted
    ? "Time Slot"
    : isPending
      ? "Requested Slot"
      : "Time Window";

  const hasThirdColumn = Boolean(appointment?.advisor || appointment?.status);

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 bg-white rounded-xl border border-gray-200/80 shadow-xs p-4">
      {/* Image Container */}
      <div className="md:col-span-4 relative aspect-video rounded-lg overflow-hidden bg-gray-100 w-full h-full">
        <span
          className={`absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full text-xs font-semibold shadow-xs ${badge.textClass}`}
        >
          {BadgeIcon ? (
            <BadgeIcon size={13} className="shrink-0" />
          ) : (
            <span className={`w-2 h-2 rounded-full ${badge.dotClass}`} />
          )}
          <span>{status}</span>
        </span>

        <span className="absolute bottom-3 left-3 z-10 bg-primary/85 backdrop-blur-xs text-white text-[11px] font-medium px-2.5 py-1 rounded-md">
          Ref: #{reference}
        </span>

        <img
          src={image}
          alt={title}
          className="object-fill rounded-lg"
        />
      </div>

      {/* Right Details Container */}
      <div className="md:col-span-8 flex flex-col justify-between gap-4">
        <div>
          {/* Top Section */}
          <section className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-primary leading-snug">
                {title}
              </h2>
              <span className="inline-flex items-center gap-1 text-xs text-subText mt-0.5">
                <MapPin size={13} className="shrink-0" />
                <span>{location}</span>
              </span>
            </div>

            <div className="text-right shrink-0">
              <p className="text-lg font-bold text-primary">
                EGP {Number(price).toLocaleString()}
                <span className="text-xs font-normal text-subText">
                  {" "}
                  / {priceUnit}
                </span>
              </p>
              <span className="text-[11px] text-subText">
                {isCancelled ? "Rented" : "Available"} • {propertyDetails?.area}{" "}
                sqm • {propertyDetails?.bedrooms} Beds
              </span>
            </div>
          </section>

          {/* Middle Section */}
          <section className="flex flex-col gap-2.5">
            {appointment?.notice && (
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-amber-50 border border-amber-200/70 text-amber-800 text-xs">
                <Info size={14} className="shrink-0" />
                <span>{appointment.notice}</span>
              </div>
            )}

            {/* Standard Appointment Info Grid */}
            {appointment && !review && (
              <>
                <div
                  className={`bg-neutral border border-gray-100 rounded-lg px-4 py-2.5 grid grid-cols-1 gap-3 ${
                    hasThirdColumn ? "sm:grid-cols-3" : "sm:grid-cols-2"
                  }`}
                >
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-subText">
                      <Calendar size={12} className="shrink-0" />
                      <span>{dateLabel}</span>
                    </span>
                    <h3 className="text-xs font-semibold text-primary mt-0.5">
                      {appointment.date}
                    </h3>
                  </div>

                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-subText">
                      <Clock size={12} className="shrink-0" />
                      <span>{timeLabel}</span>
                    </span>
                    <h3 className="text-xs font-semibold text-primary mt-0.5">
                      {appointment.time}
                    </h3>
                  </div>

                  {appointment.advisor && (
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] text-subText">
                        <IdCard size={12} className="shrink-0" />
                        <span>Assigned Advisor</span>
                      </span>
                      <h3 className="text-xs font-semibold text-primary mt-0.5">
                        {appointment.advisor}
                      </h3>
                    </div>
                  )}

                  {appointment.status && (
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] text-subText">
                        <CheckSquare size={12} className="shrink-0" />
                        <span>Status</span>
                      </span>
                      <h3 className="text-xs font-semibold text-emerald-700 mt-0.5">
                        {appointment.status}
                      </h3>
                    </div>
                  )}
                </div>

                {(appointment.meetingPoint ||
                  appointment.clientNotes ||
                  appointment.notes) && (
                  <div className="flex flex-col gap-1 text-xs text-subText">
                    {appointment.meetingPoint && (
                      <p>
                        <span className="font-semibold text-primary">
                          Meeting Point:{" "}
                        </span>
                        <span>{appointment.meetingPoint}</span>
                      </p>
                    )}
                    {appointment.clientNotes && (
                      <p>
                        <span className="font-semibold text-primary">
                          Client Notes:{" "}
                        </span>
                        <span>&ldquo;{appointment.clientNotes}&rdquo;</span>
                      </p>
                    )}
                    {appointment.notes && (
                      <p>
                        <span className="font-semibold text-primary">
                          {isCompleted ? "Appointment Notes: " : "Notes: "}
                        </span>
                        <span>&ldquo;{appointment.notes}&rdquo;</span>
                      </p>
                    )}
                  </div>
                )}
              </>
            )}

            {/* Review Block */}
            {review && (
              <>
                <div className="bg-neutral border border-gray-100 rounded-lg px-4 py-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <div className="flex items-center gap-0.5 text-amber-500">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            size={13}
                            fill="currentColor"
                            className="shrink-0"
                          />
                        ))}
                      </div>
                      <span className="text-xs font-bold text-primary">
                        {review.rating.toFixed(1)} /{" "}
                        {review.maxRating.toFixed(1)}
                      </span>
                    </div>
                    <span className="text-[11px] text-subText">
                      Reviewed on {review.reviewedOn}
                    </span>
                  </div>
                  <p className="text-xs italic text-subText mt-1.5">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>

                {appointment?.walkthroughDate && (
                  <p className="text-xs text-subText">
                    <span className="font-semibold text-primary">
                      Walkthrough Date:{" "}
                    </span>
                    <span>
                      {appointment.walkthroughDate} at{" "}
                      {appointment.walkthroughTime}
                    </span>
                  </p>
                )}
              </>
            )}

            {/* Cancellation Block */}
            {cancellation && (
              <>
                <div className="bg-neutral border border-gray-200/80 rounded-lg px-4 py-3 flex items-start gap-2.5">
                  <XCircle size={15} className="text-subText shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-semibold text-primary">
                      Cancellation Reason
                    </p>
                    <p className="text-subText mt-0.5">{cancellation.reason}</p>
                  </div>
                </div>

                <p className="text-xs text-subText">
                  <span className="font-semibold text-primary">
                    Originally Scheduled:{" "}
                  </span>
                  <span>
                    {cancellation.originallyScheduled} at{" "}
                    {cancellation.originallyScheduledTime}
                  </span>
                </p>
              </>
            )}
          </section>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-gray-100">
          <span className="text-[11px] text-subText">
            {cancellation
              ? `Cancelled on ${cancellation.cancelledOn}`
              : `Requested on ${appointment?.requestedOn}`}
          </span>

          <div className="flex flex-wrap items-center gap-2">
            {actions.map((action, index) => {
              const isLast = index === actions.length - 1;
              return (
                <button
                  key={action}
                  type="button"
                  className={getActionButtonStyle(action, isLast)}
                >
                  {action === "Write a Review" && <SquarePen size={13} />}
                  {action === "Re-book Viewing" && <RotateCcw size={13} />}
                  <span>{action}</span>
                  {action === "View Property" && isLast && (
                    <ArrowRight size={13} />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AppointmentsCards;
