import { Routes, Route } from "react-router-dom";
import DashboardPage from "../features/admin/Dashboard/pages/DashboardPage";
import InventoryPage from "../features/admin/Inventory/pages/InventoryPage";

function AdminRouter() {
  return (
    <Routes>
      {/* Admin Routes */}
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/inventory" element={<InventoryPage/>}/>
    </Routes>
  );
}

export default AdminRouter;
