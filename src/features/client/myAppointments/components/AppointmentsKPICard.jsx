function AppointmentsKPICard(props) {
  return (
    <div className="flex justify-between items-center bg-white rounded-xl p-4">
      <div className={`${props.textColor} flex flex-col gap-1.75`}>
        <span className="text-[10px] font-bold uppercase pt-1.75">
          {props.title}
        </span>
        <h1 className="text-[24px] font-semibold">{props.value}</h1>
      </div>
      <div
        className={`${props.bgColor} ${props.textColor} w-fit p-2 rounded-xl`}
      >
        <props.icon />
      </div>
    </div>
  );
}

export default AppointmentsKPICard;
