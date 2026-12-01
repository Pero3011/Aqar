import { Routes, Route } from "react-router-dom";
import DashboardPage from "../features/admin/Dashboard/pages/DashboardPage";
import InventoryPage from "../features/admin/Inventory/pages/InventoryPage";
import RequestsPage from "../features/admin/Requests/pages/RequestsPage";

function AdminRouter() {
  return (
    <Routes>
      {/* Admin Routes */}
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/inventory" element={<InventoryPage />} />
      <Route path="/requests" element={<RequestsPage />} />
    </Routes>
  );
}

export default AdminRouter;
