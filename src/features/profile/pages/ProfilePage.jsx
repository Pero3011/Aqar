import ProfileKPICardGrid from "../components/ProfileKPICardGrid";

function ProfilePage() {
  return (
    <div className="flex flex-col gap-10 py-6 px-8">
      {/* Heading */}
      <header>
        <span className="text-sm text-subText">{`Portal > My Account > Profile & Activity`}</span>
        <div className="flex items-center justify-between">
          <h1 className="font-semibold text-[32px] text-primary">
            Client Account Overview
          </h1>
          <span className="flex items-center gap-2 uppercase text-[10px] font-bold text-subText bg-[#F2F3F6] rounded-full px-2 py-1">
            <span className="block w-2 h-2 bg-secondary rounded-full"></span>
            AQAR PREMIER CONCIERGE TIER
          </span>
        </div>
      </header>

      {/* Profile KPI Cards   */}
      <ProfileKPICardGrid />
    </div>
  );
}

export default ProfilePage;
