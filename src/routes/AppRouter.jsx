import { Routes, Route } from "react-router-dom";
import ProfilePage from "../features/profile/pages/ProfilePage";
import FavouritesPage from "../features/myFavourites/pages/FavouritesPage";
import AppointmentsPage from "../features/myAppointments/pages/AppointmentsPage";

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
