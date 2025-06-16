import { ReactNode, useContext } from "react";
import { AuthContext } from "../service/AuthProvider";
import { Navigate } from "react-router";

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles: string[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
  const { isLoggedIn, userData } = useContext(AuthContext);
  const hasAccess = isLoggedIn && allowedRoles.includes(userData.role);

  return hasAccess ? children : <Navigate replace={true} to="/access-denied" />;
};

export default ProtectedRoute;
