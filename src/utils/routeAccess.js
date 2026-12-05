import { ROLES, ROLE_VALUES } from './roles';

export const ACCESS = {
  PUBLIC: 'public',
  GUEST: 'guest',
  PRIVATE: 'private',
};

/**
 * Política central de acceso: única fuente de verdad para el router
 * y para el filtrado de la navegación.
 */
export const ROUTE_POLICY = {
  '/': { access: ACCESS.PUBLIC },
  '/login': { access: ACCESS.GUEST },
  '/register': { access: ACCESS.GUEST },
  '/info': { access: ACCESS.PRIVATE, roles: [ROLES.OWNER] },
  '/bookings': { access: ACCESS.PRIVATE, roles: ROLE_VALUES },
};

export const ROLE_HOME_ROUTE = {
  [ROLES.OWNER]: '/',
  [ROLES.PROVIDER]: '/bookings?sub=provider',
};

const stripQuery = path => path.split(/[?#]/)[0];

export const getHomeRoute = role => ROLE_HOME_ROUTE[role] ?? '/';

/**
 * Indica si `user` (o un invitado si es null) puede abrir `path`.
 * Las rutas sin política explícita se tratan como públicas.
 */
export function canAccessPath(path, user) {
  const policy = ROUTE_POLICY[stripQuery(path)];
  if (!policy || policy.access === ACCESS.PUBLIC) return true;
  if (policy.access === ACCESS.GUEST) return !user;
  return Boolean(user) && policy.roles.includes(user.role);
}
