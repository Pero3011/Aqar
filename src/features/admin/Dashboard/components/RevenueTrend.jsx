import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  LabelList,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { useFetch } from "../../../../hooks/useFetch";
import { dashboardService } from "../../../../services/dashboardService";
import { ErrorState, LoadingState } from "../../../../components/shared/DataState";

function RevenueTrend() {
  const {
    data: revenueData,
    loading,
    error,
    retry,
  } = useFetch(() => dashboardService.getRevenueTrend(), []);

  if (loading) return <LoadingState message="Loading revenue..." />;
  if (error) return <ErrorState message={error} onRetry={retry} />;

  const items = revenueData || [];

  return (
    <div className="flex flex-col justify-between gap-4 p-5 rounded-xl shadow-medium bg-white">
      {/* Card Header */}
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-bold text-primary">Revenue Trend</h2>
        <span className="text-xs font-semibold text-subText">Last 6 Mos</span>
      </div>

      {/* Recharts Bar Chart */}
      <div className="w-full h-44">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={items}
            margin={{ top: 22, right: 4, left: 4, bottom: 0 }}
          >
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#44474D", fontSize: 12, fontWeight: 500 }}
            />
            <Tooltip
              cursor={{ fill: "#F6F7FA" }}
              formatter={(value) => [`EGP ${value}M`, "Revenue"]}
            />
            <Bar dataKey="revenue" radius={[6, 6, 0, 0]} maxBarSize={36}>
              {items.map((entry) => (
                <Cell
                  key={entry.month}
                  fill={entry.active ? "#6E4D00" : "#E5E7EB"}
                />
              ))}
              <LabelList
                dataKey="label"
                position="top"
                fill="#6E4D00"
                fontSize={11}
                fontWeight={700}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Footer Summary */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-medium text-subText">Starting EGP 1.9M</span>
        <span className="font-bold text-emerald-700">+29.7% H1 Total</span>
      </div>
    </div>
  );
}

export default RevenueTrend;
