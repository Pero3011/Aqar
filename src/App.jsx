import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/shared/ProtectedRoute";
import PageLoader from "./components/shared/PageLoader";

const Admin = lazy(() => import("./features/admin/Admin"));
const Client = lazy(() => import("./features/client/Client"));
const Auth = lazy(() => import("./routes/Auth"));

function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/auth/*" element={<Auth />} />
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <Admin />
            </ProtectedRoute>
          }
        />
        <Route path="/*" element={<Client />} />
      </Routes>
    </Suspense>
  );
}

export default App;
