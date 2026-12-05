import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import { getHomeRoute } from '../../utils/routeAccess';
import { SessionLoader } from './SessionLoader';

/**
 * Restringe una ruta a los roles indicados. Un usuario con otro rol vuelve a su
 * pantalla de inicio; sin sesión se envía a Login.
 */
export function RoleRoute({ allowedRoles, children }) {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return <SessionLoader />;
  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: `${location.pathname}${location.search}` }}
      />
    );
  }
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to={getHomeRoute(user.role)} replace />;
  }
  return children;
}
