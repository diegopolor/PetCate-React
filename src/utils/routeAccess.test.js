import { describe, expect, it } from 'vitest';
import { ROLES, isValidRole } from './roles';
import { canAccessPath, getHomeRoute } from './routeAccess';

const owner = { id: '1', role: ROLES.OWNER };
const provider = { id: '2', role: ROLES.PROVIDER };

describe('roles', () => {
  it('solo acepta propietario y proveedor', () => {
    expect(isValidRole('propietario')).toBe(true);
    expect(isValidRole('proveedor')).toBe(true);
    expect(isValidRole('admin')).toBe(false);
    expect(isValidRole('owner')).toBe(false);
    expect(isValidRole(undefined)).toBe(false);
  });
});

describe('canAccessPath', () => {
  it('Home es pública para todos', () => {
    expect(canAccessPath('/', null)).toBe(true);
    expect(canAccessPath('/', owner)).toBe(true);
    expect(canAccessPath('/', provider)).toBe(true);
  });

  it('un invitado no accede a rutas privadas', () => {
    expect(canAccessPath('/info', null)).toBe(false);
    expect(canAccessPath('/bookings', null)).toBe(false);
  });

  it('/info es exclusiva del propietario', () => {
    expect(canAccessPath('/info', owner)).toBe(true);
    expect(canAccessPath('/info', provider)).toBe(false);
  });

  it('/bookings admite ambos roles e ignora el query string', () => {
    expect(canAccessPath('/bookings', owner)).toBe(true);
    expect(canAccessPath('/bookings?sub=provider', provider)).toBe(true);
  });

  it('Login y Register son solo para invitados', () => {
    expect(canAccessPath('/login', null)).toBe(true);
    expect(canAccessPath('/register', null)).toBe(true);
    expect(canAccessPath('/login', owner)).toBe(false);
    expect(canAccessPath('/register', provider)).toBe(false);
  });

  it('un rol desconocido no accede a rutas privadas', () => {
    expect(canAccessPath('/bookings', { role: 'admin' })).toBe(false);
  });
});

describe('getHomeRoute', () => {
  it('redirige según el rol', () => {
    expect(getHomeRoute(ROLES.OWNER)).toBe('/');
    expect(getHomeRoute(ROLES.PROVIDER)).toBe('/bookings?sub=provider');
    expect(getHomeRoute('otro')).toBe('/');
  });

  it('el inicio de cada rol es accesible para ese rol (sin bucles)', () => {
    [owner, provider].forEach(user => {
      expect(canAccessPath(getHomeRoute(user.role), user)).toBe(true);
    });
  });
});
