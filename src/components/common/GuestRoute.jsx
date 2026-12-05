import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import { canAccessPath, getHomeRoute } from '../../utils/routeAccess';
import { SessionLoader } from './SessionLoader';

/**
 * Rutas solo para invitados (Login, Register). Un usuario autenticado es
 * redirigido a la ruta que intentaba abrir (si su rol la permite) o a su inicio.
 */
export function GuestRoute({ children }) {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return <SessionLoader />;
  if (user) {
    const requested = location.state?.from;
    const destination =
      requested && canAccessPath(requested, user)
        ? requested
        : getHomeRoute(user.role);
    return <Navigate to={destination} replace />;
  }
  return children;
}
