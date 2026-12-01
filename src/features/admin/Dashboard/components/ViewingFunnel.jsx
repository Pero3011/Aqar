const stats = [
  {
    count: 48,
    label: "Confirmed",
    boxColor: "bg-emerald-50",
    textColor: "text-emerald-800",
  },
  {
    count: 14,
    label: "Pending",
    boxColor: "bg-amber-50",
    textColor: "text-amber-800",
  },
  {
    count: 6,
    label: "Cancelled",
    boxColor: "bg-rose-50",
    textColor: "text-rose-800",
  },
];

function ViewingFunnel() {
  return (
    <div className="flex flex-col justify-between gap-5 p-5 rounded-xl shadow-medium bg-white">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-base font-bold text-primary leading-snug">
          Viewing Funnel
        </h2>
        <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full shrink-0">
          70.5% Conv.
        </span>
      </div>

      {/* Funnel Bar & Stat Boxes */}
      <div className="flex flex-col gap-4">
        <div className="h-3 w-full rounded-full overflow-hidden flex bg-gray-100">
          <div className="bg-[#38B57C] h-full w-[70.6%]" />
          <div className="bg-[#E59800] h-full w-[20.6%]" />
          <div className="bg-[#E53E51] h-full w-[8.8%]" />
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={`${stat.boxColor} ${stat.textColor} rounded-xl py-3 px-2 flex flex-col items-center justify-center text-center`}
            >
              <span className="text-xl font-bold">{stat.count}</span>
              <span className="text-[11px] font-semibold mt-0.5">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <p className="text-xs font-medium text-subText">
        68 total booking dispatches across all districts
      </p>
    </div>
  );
}

export default ViewingFunnel;
