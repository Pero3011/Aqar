import { ArrowDown, ArrowUp } from "lucide-react";

function DashboardKPICard({ title, icon: Icon, value, rate, rateIcon: RateIcon, unit }) {
  const sign = Number(rate) > 0 ? "+" : "";
  const TrendIcon = RateIcon || (Number(rate) < 0 ? ArrowDown : ArrowUp);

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
        <span className="flex items-center text-[12px] font-bold gap-2">
          <TrendIcon size={20} />
          {sign}{rate}%{unit}
        </span>
      </div>
    </div>
  );
}

export default DashboardKPICard;
