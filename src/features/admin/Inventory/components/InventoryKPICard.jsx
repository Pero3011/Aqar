function InventoryKPICard({
  title,
  value,
  dotColor,
  icon: Icon,
  iconColor = "text-primary",
}) {
  return (
    <div className="flex items-center justify-between gap-4 p-5 rounded-2xl bg-neutral border border-gray-100">
      {/* Left Title + Value */}
      <div className="min-w-0">
        <h2 className="text-[11px] font-bold uppercase tracking-wider text-subText">
          {title}
        </h2>
        <div className="flex items-center gap-2 mt-1">
          {dotColor && (
            <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${dotColor}`} />
          )}
          <p className="text-2xl font-bold text-primary truncate">{value}</p>
        </div>
      </div>

      {/* Right Icon Box */}
      <div className="w-11 h-11 rounded-xl bg-white shadow-2xs flex items-center justify-center shrink-0">
        <Icon size={20} className={iconColor} />
      </div>
    </div>
  );
}

export default InventoryKPICard;
