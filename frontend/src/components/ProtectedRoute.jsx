import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Wrap protected routes; optionally restrict to given roles, e.g. roles={["warden","admin"]}
const ProtectedRoute = ({ children, roles }) => {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;

  return children;
};

export default ProtectedRoute;
