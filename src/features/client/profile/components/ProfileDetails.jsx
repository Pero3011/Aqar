import {
  BadgeCheck,
  Bell,
  BookMarked,
  Calendar,
  ChevronRight,
  Lock,
  Mail,
  MapPin,
  Phone,
  SquareArrowRightExit,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../../context/AuthContext";

function formatDate(dateValue) {
  if (!dateValue) return "Recently";
  const d = new Date(dateValue);
  if (Number.isNaN(d.getTime())) return "Recently";
  return d.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
}

function getInitials(fullName) {
  const parts = String(fullName || "Aqar Client").trim().split(/\s+/).filter(Boolean);
  return parts.slice(0, 2).map((p) => p.charAt(0).toUpperCase()).join("") || "AC";
}

const Actions = [
  { icon: Bell, label: "Notification Preferences" },
  { icon: BookMarked, label: "Saved Searches" },
  { icon: Lock, label: "Security Settings" },
];

function ProfileDetails({ profile }) {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const fullName = profile?.fullName || "Aqar Client";
  const email = profile?.email || "";
  const role = profile?.role || "client";

  const labels = [
    { icon: Mail, label: "Email", value: email },
    ...(profile?.phoneNumber ? [{ icon: Phone, label: "Phone", value: profile.phoneNumber }] : []),
    { icon: MapPin, label: "Location", value: profile?.location || "Cairo, Egypt" },
    { icon: Calendar, label: "Registered", value: formatDate(profile?.createdAt) },
  ];

  const handleSignOut = async () => {
    await logout();
    navigate("/auth");
  };

  return (
    <div className="flex flex-col gap-6 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
      <header className="flex flex-col gap-3 items-center">
        <div className="relative flex items-center justify-center w-24 h-24 bg-primary rounded-full border-2 border-secondary/40">
          <span className="text-3xl font-semibold text-[#FFDEAB]">{getInitials(fullName)}</span>
          <BadgeCheck color="white" fill="#C9973A" size={24} className="absolute right-0 bottom-0 rounded-full bg-white" />
        </div>

        <div className="text-center">
          <h2 className="text-xl font-semibold text-primary">{fullName}</h2>
          <span className="text-sm text-subText">{email}</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="bg-primary text-white px-3.5 py-1 rounded-full font-semibold capitalize">{role}</span>
          <span className="bg-neutral text-subText px-3 py-1 rounded-full font-medium">Verified Resident</span>
        </div>
      </header>

      <div className="flex flex-col gap-3 bg-neutral rounded-xl p-4">
        {labels.map((item) => (
          <div key={item.label} className="flex items-center justify-between gap-2 text-sm">
            <div className="flex items-center gap-2 text-subText">
              <item.icon className="text-secondary shrink-0" size={18} />
              <span>{item.label}</span>
            </div>
            <span className="font-semibold text-primary truncate max-w-[60%]">{item.value}</span>
          </div>
        ))}
      </div>

      <div>
        <h3 className="uppercase text-xs tracking-wider font-semibold text-subText mb-2">Account Actions</h3>
        <div className="flex flex-col gap-1 text-sm font-medium text-primary">
          {Actions.map((action) => (
            <button key={action.label} type="button" className="flex items-center justify-between p-2.5 rounded-lg hover:bg-neutral transition-colors">
              <div className="flex items-center gap-2.5">
                <action.icon size={18} className="text-subText" />
                <span>{action.label}</span>
              </div>
              <ChevronRight size={18} className="text-subText" />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          className="flex items-center justify-center gap-2 w-full text-sm font-semibold text-red-700 hover:bg-red-700 hover:text-white p-2.5 rounded-lg transition-colors mt-4"
        >
          <SquareArrowRightExit size={18} />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
}

export default ProfileDetails;
