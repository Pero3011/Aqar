import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const defaultData = [
  {
    name: "Confirmed / Attended",
    value: 5,
    color: "#065F46",
  },
  {
    name: "Pending Confirmation",
    value: 2,
    color: "#D97706",
  },
  {
    name: "Cancelled by Client",
    value: 1,
    color: "#DC2626",
  },
];

function CustomePieChart({ data = defaultData }) {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="w-full h-64 relative">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={95}
            startAngle={90}
            endAngle={-270}
            paddingAngle={2}
            stroke="none"
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>

          <Tooltip />
        </PieChart>
      </ResponsiveContainer>

      {/* Center Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-3xl font-bold text-primary">{total}</span>
        <span className="text-xs font-bold tracking-wider text-subText">
          TOTAL TOURS
        </span>
      </div>
    </div>
  );
}

export default CustomePieChart;
