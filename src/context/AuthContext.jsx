import { useCallback, useMemo, useState } from 'react';
import { authService } from '../services/authService';
import { authStorage } from '../services/authStorage';
import { AuthContext } from './authContextValue';

/**
 * Comparte el usuario autenticado y las acciones de acceso con toda la app.
 * Recibe el servicio por props (inversión de dependencias) para facilitar pruebas.
 */
export function AuthProvider({ children, service = authService }) {
  const [user, setUser] = useState(() => authStorage.load());

  const startSession = useCallback((sessionUser, remember) => {
    authStorage.save(sessionUser, remember);
    setUser(sessionUser);
    return sessionUser;
  }, []);

  const login = useCallback(
    async ({ remember = false, ...credentials }) =>
      startSession(await service.login(credentials), remember),
    [service, startSession]
  );

  const register = useCallback(
    async payload => startSession(await service.register(payload), true),
    [service, startSession]
  );

  const logout = useCallback(() => {
    authStorage.clear();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, isAuthenticated: Boolean(user), login, register, logout }),
    [user, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
