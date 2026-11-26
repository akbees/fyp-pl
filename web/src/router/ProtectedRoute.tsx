import {lazy, ReactNode, useContext} from 'react';
import {AuthContext} from '../service/AuthProvider';
const AccessDenied = lazy(() => import('../components/shared/AccessDenied'));

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles: string[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({children, allowedRoles}) => {
  const {isLoggedIn, userData} = useContext(AuthContext);
  const hasAccess = isLoggedIn && allowedRoles.includes(userData.role);

  return hasAccess ? children : <AccessDenied />;
};

export default ProtectedRoute;
