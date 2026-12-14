import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { useFetch } from "../../../../hooks/useFetch";
import { dashboardService } from "../../../../services/dashboardService";
import { ErrorState, LoadingState } from "../../../../components/shared/DataState";

function OccupancyMix() {
  const {
    data: occupancyData,
    loading,
    error,
    retry,
  } = useFetch(() => dashboardService.getOccupancyMix(), []);

  if (loading) return <LoadingState message="Loading occupancy..." />;
  if (error) return <ErrorState message={error} onRetry={retry} />;

  const items = occupancyData || [];
  const totalUnits = items.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="flex flex-col justify-between gap-4 p-5 rounded-xl shadow-medium bg-white">
      {/* Card Header */}
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-bold text-primary">Occupancy Mix</h2>
        <span className="text-xs font-semibold text-subText">
          {totalUnits} Total
        </span>
      </div>

      {/* Recharts Donut Chart */}
      <div className="w-full h-44 relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={items}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={48}
              outerRadius={68}
              startAngle={90}
              endAngle={-270}
              stroke="none"
            >
              {items.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-2xl font-bold text-primary">{totalUnits}</span>
          <span className="text-xs font-medium text-subText">Units</span>
        </div>
      </div>

      {/* Bottom Legend */}
      <div className="flex flex-col gap-2.5">
        {items.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between gap-2 text-sm"
          >
            <div className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${item.dotColor}`} />
              <span className="font-medium text-primary">{item.name}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-primary">{item.value}</span>
              <span className="text-xs text-subText">({item.percent})</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OccupancyMix;
