import AppointmentsCards from "./AppointmentsCards";
import { ErrorState, LoadingState } from "../../../../components/shared/DataState";

function AppointmentsCardsGrid({ appointments, loading, error, onRetry, onCancel, onEditNotes }) {
  if (loading) return <LoadingState message="Loading appointments..." />;
  if (error) return <ErrorState message={error} onRetry={onRetry} />;
  if (!appointments || appointments.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 shadow-xs p-10 text-center">
        <p className="text-base font-semibold text-primary">No appointments found.</p>
        <p className="mt-1 text-sm text-subText">Try changing filters or book a new viewing.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {appointments.map((appointment) => (
        <AppointmentsCards
          key={appointment.id}
          appointment={appointment}
          onCancel={onCancel}
          onEditNotes={onEditNotes}
        />
      ))}
    </div>
  );
}

export default AppointmentsCardsGrid;
