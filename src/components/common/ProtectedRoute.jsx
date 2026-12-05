import { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import { isValidRole } from '../../utils/roles';
import { SessionLoader } from './SessionLoader';

/**
 * Exige una sesión válida. Sin sesión redirige a Login recordando el destino;
 * una sesión con rol inválido se limpia y se solicita autenticación de nuevo.
 */
export function ProtectedRoute({ children }) {
  const { user, isLoading, logout } = useAuth();
  const location = useLocation();
  const hasInvalidSession = Boolean(user) && !isValidRole(user.role);

  useEffect(() => {
    if (hasInvalidSession) logout();
  }, [hasInvalidSession, logout]);

  if (isLoading) return <SessionLoader />;
  if (!user || hasInvalidSession) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: `${location.pathname}${location.search}` }}
      />
    );
  }
  return children;
}
