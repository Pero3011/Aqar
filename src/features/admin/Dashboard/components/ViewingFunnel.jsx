function ViewingFunnel({ stats = {} }) {
  const items = stats.items || [];
  const total = items.reduce((sum, item) => sum + item.count, 0);
  const conversion = Number(stats.conversionRatePercent ?? 0);

  const getWidth = (count) => (total > 0 ? (count / total) * 100 : 0);

  return (
    <div className="flex flex-col justify-between gap-5 p-5 rounded-xl shadow-medium bg-white">
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-base font-bold text-primary leading-snug">
          Viewing Funnel
        </h2>
        <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full shrink-0">
          {conversion.toFixed(1)}% Conv.
        </span>
      </div>

      <div className="flex flex-col gap-4">
        <div className="h-3 w-full rounded-full overflow-hidden flex bg-gray-100">
          {items.map((stat, index) => {
            const colors = ["bg-[#38B57C]", "bg-[#E59800]", "bg-[#E53E51]"];
            return (
              <div
                key={stat.label}
                className={colors[index % colors.length] + " h-full"}
                style={{ width: getWidth(stat.count) + "%" }}
              />
            );
          })}
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {items.map((stat) => (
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

      <p className="text-xs font-medium text-subText">
        {stats.totalDispatches ?? total} total booking dispatches across all districts
      </p>
    </div>
  );
}

export default ViewingFunnel;
