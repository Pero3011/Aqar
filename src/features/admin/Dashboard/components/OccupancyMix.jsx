import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

// 1. Chart & legend data — update values, colors, or labels here
const occupancyData = [
  {
    name: "Available",
    value: 84,
    percent: "59.2%",
    color: "#38B57C", // Slice color in the pie chart
    dotColor: "bg-[#38B57C]", // Dot color in the legend below
  },
  {
    name: "Rented",
    value: 58,
    percent: "40.8%",
    color: "#0B1F3A",
    dotColor: "bg-primary",
  },
];

function OccupancyMix() {
  // 2. Automatically calculate total units from the data array
  const totalUnits = occupancyData.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="flex flex-col justify-between gap-4 p-5 rounded-xl shadow-medium bg-white">
      {/* Card Header */}
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-bold text-primary">Occupancy Mix</h2>
        <span className="text-xs font-semibold text-subText">
          {totalUnits} Total
        </span>
      </div>

      {/* 3. Recharts Donut Chart */}
      <div className="w-full h-44 relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={occupancyData}
              dataKey="value" // Field used for slice size
              nameKey="name" // Field used in tooltip
              cx="50%"
              cy="50%"
              innerRadius={48} // Inner cutout size (creates the donut hole)
              outerRadius={68} // Outer ring size
              startAngle={90} // Start drawing from 12 o'clock
              endAngle={-270} // Draw full 360 degrees clockwise
              stroke="none" // Remove white border between slices
            >
              {/* Apply each item's color to its slice */}
              {occupancyData.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>

            {/* Hover tooltip showing slice name and value */}
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

        {/* 4. Center text inside the donut hole (pointer-events-none keeps chart hover working) */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-2xl font-bold text-primary">{totalUnits}</span>
          <span className="text-xs font-medium text-subText">Units</span>
        </div>
      </div>

      {/* 5. Bottom Legend */}
      <div className="flex flex-col gap-2.5">
        {occupancyData.map((item) => (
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
