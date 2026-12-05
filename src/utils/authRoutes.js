import { AUTH_ERROR } from '../services/authService';

export const ROLE_HOME_ROUTE = {
  owner: '/',
  provider: '/bookings?sub=provider',
};

export const REDIRECT_DELAY_MS = 900;

export function getAuthErrorKey(error) {
  return AUTH_ERROR[error?.code]
    ? `auth.errors.${error.code}`
    : 'auth.errors.UNKNOWN';
}
