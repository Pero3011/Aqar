function ProfileKPICard(props) {
  return (
    <div className="min-h-55 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h4 className="text-[16px] font-semibold text-subText">
          {props.title}
        </h4>

        <div className="bg-[#EDEEF1] rounded-xl p-3">
          <props.icon color="#0B1F3A" size={23} />
        </div>
      </div>

      {/* Main Value */}
      <div className="my-3">
        <h1 className="text-4xl font-bold text-[#0B1F3A]">{props.value}</h1>

        <span className="text-subText text-sm font-semibold">
          {props.description}
        </span>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <span className="text-[#7D5700] text-sm font-bold">{props.footer}</span>

        {props.footerIcon ? (
          <props.footerIcon color="#7D5700" size={18} fill="#7D5700" />
        ) : (
          <span className="text-sm text-[#7D5700] font-semibold">
            {props.footerRight}
          </span>
        )}
      </div>
    </div>
  );
}

export default ProfileKPICard;