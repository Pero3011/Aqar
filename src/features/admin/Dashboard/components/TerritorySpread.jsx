import { useFetch } from "../../../../hooks/useFetch";
import { dashboardService } from "../../../../services/dashboardService";
import { ErrorState, LoadingState } from "../../../../components/shared/DataState";

function TerritorySpread() {
  const {
    data: territories,
    loading,
    error,
    retry,
  } = useFetch(() => dashboardService.getTerritorySpread(), []);

  if (loading) return <LoadingState message="Loading territories..." />;
  if (error) return <ErrorState message={error} onRetry={retry} />;

  return (
    <div className="flex flex-col justify-between gap-5 p-5 rounded-xl shadow-medium bg-white">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-bold text-primary">Territory Spread</h2>
        <span className="text-xs font-semibold text-subText">Top 5</span>
      </div>

      <div className="flex flex-col gap-3">
        {(territories || []).map((territory) => (
          <div key={territory.name} className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-primary truncate">
                {territory.name}
              </span>
              <span className="font-bold text-primary shrink-0">
                {territory.count}
              </span>
            </div>
            <div className="w-full h-2 bg-bgLight rounded-full overflow-hidden">
              <div
                className={`h-full bg-primary rounded-full ${territory.barWidth}`}
              />
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs font-medium text-subText">
        Highest demand volume: New Cairo 5th Settlement
      </p>
    </div>
  );
}

export default TerritorySpread;
