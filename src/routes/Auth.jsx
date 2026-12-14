import { Navigate, Routes, Route } from "react-router-dom";
import AuthPage from "../features/auth/pages/AuthPage";
import NotFoundPage from "../components/shared/NotFoundPage";
import InfoPlaceholderPage from "../components/shared/InfoPlaceholderPage";

function Auth() {
  return (
    <Routes>
      <Route path="/" element={<AuthPage />} />
      <Route path="/signin" element={<Navigate to="/auth" replace />} />
      <Route path="/signup" element={<Navigate to="/auth" replace />} />
      <Route
        path="/forgot-password"
        element={
          <InfoPlaceholderPage
            title="Reset Password"
            description="Password recovery will be available once backend authentication is connected."
          />
        }
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default Auth;
