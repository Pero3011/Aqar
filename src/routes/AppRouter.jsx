import { Suspense, lazy } from "react";
import { Navigate, Routes, Route } from "react-router-dom";
import NotFoundPage from "../components/shared/NotFoundPage";
import InfoPlaceholderPage from "../components/shared/InfoPlaceholderPage";
import PageLoader from "../components/shared/PageLoader";
import ProtectedRoute from "../components/shared/ProtectedRoute";

const ProfilePage = lazy(
  () => import("../features/client/profile/pages/ProfilePage"),
);
const FavouritesPage = lazy(
  () => import("../features/client/favourites/pages/FavouritesPage"),
);
const AppointmentsPage = lazy(
  () => import("../features/client/myAppointments/pages/AppointmentsPage"),
);
const PropsPage = lazy(() => import("../features/properties/pages/PropsPage"));
const DetailsPage = lazy(
  () => import("../features/properties/pages/DetailsPage"),
);

function AppRouter() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Client Routes */}
        <Route path="/" element={<PropsPage />} />
        <Route path="/properties" element={<Navigate to="/" replace />} />
        <Route path="/properties/:id" element={<DetailsPage />} />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/myFavourites"
          element={
            <ProtectedRoute>
              <FavouritesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/myAppointments"
          element={
            <ProtectedRoute>
              <AppointmentsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/terms"
          element={
            <InfoPlaceholderPage
              title="Terms of Brokerage"
              description="Standard residential and commercial brokerage terms for Aqar Real Estate Hub."
            />
          }
        />
        <Route
          path="/privacy"
          element={
            <InfoPlaceholderPage
              title="Privacy Policy"
              description="How Aqar Real Estate Hub collects, uses, and protects your account information."
            />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}

export default AppRouter;
