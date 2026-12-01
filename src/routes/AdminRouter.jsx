import { Routes, Route } from "react-router-dom";
import DashboardPage from "../features/admin/Dashboard/pages/DashboardPage";

function AdminRouter() {
  return (
    <Routes>
      {/* Admin Routes */}
      <Route path="/dashboard" element={<DashboardPage />} />
    </Routes>
  );
}

export default AdminRouter;
