import { Routes, Route } from "react-router-dom";
import ProfilePage from "../features/client//profile/pages/ProfilePage";
import FavouritesPage from "../features/client/myFavourites/pages/FavouritesPage";
import AppointmentsPage from "../features/client/myAppointments/pages/AppointmentsPage";
import PropsPage from "../features/properties/pages/PropsPage";
import DetailsPage from "../features/properties/pages/DetailsPage";

function AppRouter() {
  return (
    <Routes>
      {/* Client Routes */}
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/myFavourites" element={<FavouritesPage />} />
      <Route path="/myAppointments" element={<AppointmentsPage />} />
      <Route path="/properties" element={<PropsPage />} />
      <Route path="/properties/details" element={<DetailsPage />} />
    </Routes>
  );
}

export default AppRouter;
