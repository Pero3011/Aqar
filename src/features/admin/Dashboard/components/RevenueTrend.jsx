import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  LabelList,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

// 1. Monthly revenue data — set active: true to highlight a specific bar
const revenueData = [
  { month: "Sep", revenue: 1.9, label: "", active: false },
  { month: "Oct", revenue: 2.38, label: "", active: false },
  { month: "Nov", revenue: 2.32, label: "", active: false },
  { month: "Dec", revenue: 2.32, label: "", active: false },
  { month: "Jan", revenue: 2.32, label: "", active: false },
  { month: "Feb", revenue: 2.46, label: "2.46M", active: true },
];

function RevenueTrend() {
  return (
    <div className="flex flex-col justify-between gap-4 p-5 rounded-xl shadow-medium bg-white">
      {/* Card Header */}
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-bold text-primary">Revenue Trend</h2>
        <span className="text-xs font-semibold text-subText">Last 6 Mos</span>
      </div>

      {/* 2. Recharts Bar Chart */}
      <div className="w-full h-44">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={revenueData}
            margin={{ top: 22, right: 4, left: 4, bottom: 0 }} // Top space for the "2.46M" label
          >
            {/* 3. Month labels along the bottom (no axis line or tick marks) */}
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#44474D", fontSize: 12, fontWeight: 500 }}
            />

            {/* 4. Hover tooltip formatted in EGP Millions */}
            <Tooltip
              cursor={{ fill: "#F6F7FA" }}
              formatter={(value) => [`EGP ${value}M`, "Revenue"]}
            />

            {/* 5. Bars with rounded top corners */}
            <Bar dataKey="revenue" radius={[6, 6, 0, 0]} maxBarSize={36}>
              {/* Highlight the active month in gold, others in light gray */}
              {revenueData.map((entry) => (
                <Cell
                  key={entry.month}
                  fill={entry.active ? "#6E4D00" : "#E5E7EB"}
                />
              ))}

              {/* Value label rendered above the bar when entry.label is non-empty */}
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

      {/* 6. Footer Summary */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-medium text-subText">Starting EGP 1.9M</span>
        <span className="font-bold text-emerald-700">+29.7% H1 Total</span>
      </div>
    </div>
  );
}

export default RevenueTrend;
