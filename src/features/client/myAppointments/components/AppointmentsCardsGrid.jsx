import AppointmentsCards from "./AppointmentsCards";
import { useFetch } from "../../../../hooks/useFetch";
import { requestService } from "../../../../services/requestService";
import { ErrorState, LoadingState } from "../../../../components/shared/DataState";

function AppointmentsCardsGrid() {
  const {
    data: cards,
    loading,
    error,
    retry,
  } = useFetch(() => requestService.getClientAppointments(), []);

  if (loading) return <LoadingState message="Loading appointments..." />;
  if (error) return <ErrorState message={error} onRetry={retry} />;

  return (
    <div className="flex flex-col gap-4">
      {(cards || []).map((card) => (
        <AppointmentsCards key={card.id} {...card} />
      ))}
    </div>
  );
}

export default AppointmentsCardsGrid;
