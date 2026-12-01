function DashboardKPICard({ title, icon, value, rate, rateIcon, unit }) {
  const Icon = icon;
  const RateIcon = rateIcon;
  return (
    <div className="flex flex-col justify-between p-4 rounded-xl shadow-medium bg-white">
      <div className="flex items-center justify-between">
        <h3 className="text-[12px] text-subText font-semibold">{title}</h3>
        <div className="bg-bgLight p-2 rounded-lg">
          <Icon />
        </div>
      </div>

      <div>
        <h1 className="text-[32px] font-semibold">{value}</h1>
        <span
          className={`flex items-center text-[12px] font-bold gap-2`}
        >
                  <RateIcon size={20} fill={"#000000"} />
          {rate}%{unit}
        </span>
      </div>
    </div>
  );
}

export default DashboardKPICard;
