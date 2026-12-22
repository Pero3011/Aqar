import { useMemo, useState } from "react";
import { FadeInItem, StaggerContainer } from "../../../../components/shared/PageMotion";
import AppointmentAnalytics from "../components/AppointmentAnalytics";
import EditProfileDetails from "../components/EditProfileDetails";
import ProfileDetails from "../components/ProfileDetails";
import ProfileKPICardGrid from "../components/ProfileKPICardGrid";
import { useFetch } from "../../../../hooks/useFetch";
import { profileService } from "../../../../services/profileService";
import { appointmentService } from "../../../../services/appointmentService";
import { useFavourites } from "../../../../context/FavouritesContext";
import { ErrorState, LoadingState } from "../../../../components/shared/DataState";
import { useAuth } from "../../../../context/AuthContext";

function ProfilePage() {
  const { login } = useAuth();
  const { favourites } = useFavourites();
  const { data: profile, loading, error, retry, setData } = useFetch(() => profileService.getProfile(), []);
  const { data: apptStats } = useFetch(() => appointmentService.getMyStats(), []);

  const [saveMessage, setSaveMessage] = useState("");
  const [saveError, setSaveError] = useState("");

  const handleProfileSaved = (updatedProfile) => {
    setData(updatedProfile);
    // Keep auth context/navbar in sync with updated name/email/role.
    if (updatedProfile) {
      login({
        id: updatedProfile.id,
        name: updatedProfile.fullName,
        email: updatedProfile.email,
        role: updatedProfile.role,
      });
    }
    setSaveError("");
    setSaveMessage("Profile updated successfully.");
    setTimeout(() => setSaveMessage(""), 3000);
  };

  const handleProfileError = (message) => {
    setSaveMessage("");
    setSaveError(message);
  };

  const stats = useMemo(() => ({
    favorites: (favourites || []).length,
    totalAppointments: apptStats?.total ?? 0,
    confirmedAppointments: apptStats?.confirmed ?? 0,
    pendingAppointments: apptStats?.pending ?? 0,
    cancelledAppointments: apptStats?.cancelled ?? 0,
  }), [favourites, apptStats]);

  return (
    <StaggerContainer stagger={0.1} className="max-w-7xl m-auto flex flex-col gap-8">
      <FadeInItem as="header" className="flex flex-col gap-1">
        <span className="text-sm text-subText">{"Portal > My Account > Profile & Activity"}</span>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-semibold text-2xl sm:text-[32px] text-primary">Client Account Overview</h1>
          <span className="inline-flex items-center gap-2 uppercase text-[10px] tracking-wider font-bold text-subText bg-white border border-gray-200 rounded-full px-3 py-1.5 shadow-2xs">
            <span className="block w-2 h-2 bg-secondary rounded-full" />
            AQAR PREMIER CONCIERGE TIER
          </span>
        </div>
        {saveMessage && <p className="text-sm text-emerald-700 font-medium mt-2">{saveMessage}</p>}
        {saveError && <p role="alert" className="text-sm text-red-600 font-medium mt-2">{saveError}</p>}
      </FadeInItem>

      {loading && <LoadingState message="Loading profile..." />}
      {error && <ErrorState message={error} onRetry={retry} />}
      {!loading && !error && profile && (
        <>
          <FadeInItem>
            <ProfileKPICardGrid stats={stats} />
          </FadeInItem>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 flex flex-col gap-6">
              <FadeInItem>
                <ProfileDetails profile={profile} />
              </FadeInItem>
              <FadeInItem>
                <AppointmentAnalytics stats={stats} />
              </FadeInItem>
            </div>

            <FadeInItem className="lg:col-span-8">
              <EditProfileDetails
                profile={profile}
                onSaved={handleProfileSaved}
                onError={handleProfileError}
              />
            </FadeInItem>
          </div>
        </>
      )}
    </StaggerContainer>
  );
}

export default ProfilePage;
