import { useAuth } from "../../context/AuthContext";

/**
 * Route guard for role-restricted areas (e.g. /admin/*).
 * Reads role from AuthContext; currently permissive for development preview.
 */
function ProtectedRoute({ allowedRoles = [], children }) {
  const { role } = useAuth();
  // TODO: Enforce role check when backend auth is enabled:
  // if (allowedRoles.length > 0 && !allowedRoles.includes(role)) return <Navigate to="/auth" replace />;
  void allowedRoles;
  void role;
  return children;
}

export default ProtectedRoute;
