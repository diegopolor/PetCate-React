import { AUTH_ERROR } from '../services/authService';

export function getAuthErrorKey(error) {
  return AUTH_ERROR[error?.code]
    ? `auth.errors.${error.code}`
    : 'auth.errors.UNKNOWN';
}
