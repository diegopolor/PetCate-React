import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { REDIRECT_DELAY_MS } from '../utils/authRoutes';

/**
 * Navega a `target` tras un breve retardo para que el usuario vea el mensaje de éxito.
 */
export function useRedirectAfterDelay(target) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!target) return undefined;
    const timer = setTimeout(
      () => navigate(target, { replace: true }),
      REDIRECT_DELAY_MS
    );
    return () => clearTimeout(timer);
  }, [target, navigate]);
}
