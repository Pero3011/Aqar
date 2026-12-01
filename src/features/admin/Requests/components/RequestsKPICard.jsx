function RequestsKPICard({
  title,
  value,
  subValue,
  footer,
  footerIcon: FooterIcon,
  footerColor = "text-subText",
  icon: Icon,
  iconBg = "bg-bgLight",
  iconColor = "text-primary",
  highlight = false,
}) {
  return (
    <div
      className={`flex items-center justify-between gap-4 p-5 rounded-2xl bg-white shadow-medium border ${
        highlight ? "border-t-2 border-t-[#7D5700] border-gray-100" : "border-gray-100"
      }`}
    >
      {/* Left Content */}
      <div className="min-w-0 flex flex-col gap-1.5">
        <div className="flex items-center gap-1.5">
          {highlight && (
            <span className="w-1.5 h-1.5 rounded-full bg-[#7D5700] shrink-0" />
          )}
          <h2
            className={`text-[11px] font-bold uppercase tracking-wider truncate ${
              highlight ? "text-[#7D5700]" : "text-subText"
            }`}
          >
            {title}
          </h2>
        </div>

        <div className="flex items-baseline gap-1.5">
          <p className="text-3xl font-bold text-primary">{value}</p>
          <span className="text-xs font-medium text-subText">{subValue}</span>
        </div>

        <div className={`flex items-center gap-1.5 text-xs font-medium ${footerColor}`}>
          {FooterIcon && <FooterIcon size={13} className="shrink-0" />}
          <span className="truncate">{footer}</span>
        </div>
      </div>

      {/* Right Icon */}
      <div
        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}
      >
        <Icon size={20} className={iconColor} />
      </div>
    </div>
  );
}

export default RequestsKPICard;
