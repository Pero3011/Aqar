import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import NotFoundPage from "../components/shared/NotFoundPage";
import PageLoader from "../components/shared/PageLoader";

const DashboardPage = lazy(
  () => import("../features/admin/Dashboard/pages/DashboardPage"),
);
const InventoryPage = lazy(
  () => import("../features/admin/Inventory/pages/InventoryPage"),
);
const RequestsPage = lazy(
  () => import("../features/admin/Requests/pages/RequestsPage"),
);

function AdminRouter() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Admin Routes */}
        <Route path="/" element={<DashboardPage />} />
        <Route path="/inventory" element={<InventoryPage />} />
        <Route path="/requests" element={<RequestsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}

export default AdminRouter;
