import { Routes, Route } from "react-router-dom";
import ProfilePage from "../features/client//profile/pages/ProfilePage";
import FavouritesPage from "../features/client/myFavourites/pages/FavouritesPage";
import AppointmentsPage from "../features/client/myAppointments/pages/AppointmentsPage";
import DashboardPage from "../features/admin/Dashboard/pages/DashboardPage"

function AppRouter() {
  return (
    <Routes>
      {/* Client Routes */}
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/myFavourites" element={<FavouritesPage />} />
          <Route path="/myAppointments" element={<AppointmentsPage/>}/>
    </Routes>
  );
}

export default AppRouter;
