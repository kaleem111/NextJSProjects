import type { ReactNode } from "react";
import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../pages/Login/AuthContext";

interface PrivateRouteProps {
  children: ReactNode;
  roles?: string[]; // optional: restrict by roles
}

export default function PrivateRoute({ children, roles }: PrivateRouteProps) {
  const { user } = useContext(AuthContext);

  if (!user) {
    // Not logged in
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.includes(user.role || "")) {
    // Logged in but role not allowed
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
