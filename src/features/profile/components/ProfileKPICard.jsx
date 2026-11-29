function ProfileKPICard({
  title,
  icon: Icon,
  value,
  description,
  footer,
  footerIcon: FooterIcon,
  footerRight,
}) {
  return (
    <div className="p-5 bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between gap-4">
      {/* Header */}
      <div className="flex justify-between items-center gap-3">
        <h2 className="text-sm font-semibold text-subText">{title}</h2>

        <div className="bg-neutral rounded-xl p-2.5 shrink-0">
          <Icon className="text-primary" size={20} />
        </div>
      </div>

      {/* Main Value */}
      <div>
        <p className="text-3xl font-bold text-primary">{value}</p>
        <span className="text-subText text-xs font-medium">{description}</span>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-gray-100">
        <span className="text-secondary text-xs font-bold">{footer}</span>

        {FooterIcon ? (
          <FooterIcon className="text-secondary" size={16} />
        ) : (
          <span className="text-xs text-secondary font-semibold">
            {footerRight}
          </span>
        )}
      </div>
    </div>
  );
}

export default ProfileKPICard;