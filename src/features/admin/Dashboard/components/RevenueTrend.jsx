import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  LabelList,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

function RevenueTrend({ revenueData = {} }) {
  const items = revenueData.items || [];
  const change = Number(revenueData.periodChangePercent ?? 0);

  return (
    <div className="flex flex-col justify-between gap-4 p-5 rounded-xl shadow-medium bg-white">
      {/* Card Header */}
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-bold text-primary">Revenue Trend</h2>
        <span className="text-xs font-semibold text-subText">
          {revenueData.periodLabel || "Last 6 Mos"}
        </span>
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
              {items.map((entry, index) => (
                <Cell
                  key={entry.month + "-" + index}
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
        <span className="font-medium text-subText">
          Starting EGP {(Number(revenueData.startingAmount ?? 0) / 1000000).toFixed(2)}M
        </span>
        <span className="font-bold text-emerald-700">
          {change > 0 ? "+" : ""}{change.toFixed(1)}% {revenueData.periodSummaryLabel || "Total"}
        </span>
      </div>
    </div>
  );
}

export default RevenueTrend;
