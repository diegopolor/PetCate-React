import { useCallback, useEffect, useMemo, useState } from 'react';
import { AUTH_ERROR, authService } from '../services/authService';
import { authStorage } from '../services/authStorage';
import { AuthContext } from './authContextValue';

/**
 * Comparte el usuario autenticado y las acciones de acceso con toda la app.
 * Al montar, revalida la sesión persistida contra el servidor (el rol nunca se
 * toma del almacenamiento local). Recibe el servicio y el almacenamiento por
 * props (inversión de dependencias) para facilitar las pruebas.
 */
export function AuthProvider({
  children,
  service = authService,
  storage = authStorage,
}) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(() => Boolean(storage.load()));

  useEffect(() => {
    const stored = storage.load();
    if (!stored) return undefined;

    let isMounted = true;
    service
      .getSessionUser(stored.userId)
      .then(sessionUser => isMounted && setUser(sessionUser))
      .catch(error => {
        if (error?.code === AUTH_ERROR.INVALID_SESSION) storage.clear();
      })
      .finally(() => isMounted && setIsLoading(false));

    return () => {
      isMounted = false;
    };
  }, [service, storage]);

  const startSession = useCallback(
    (sessionUser, remember) => {
      storage.save(sessionUser.id, remember);
      setUser(sessionUser);
      return sessionUser;
    },
    [storage]
  );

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
    storage.clear();
    setUser(null);
  }, [storage]);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      login,
      register,
      logout,
    }),
    [user, isLoading, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
