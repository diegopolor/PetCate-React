import { hashPassword } from '../utils/passwordHash';
import { isValidRole } from '../utils/roles';
import apiClient from './apiClient';

export const AUTH_ERROR = {
  INVALID_CREDENTIALS: 'INVALID_CREDENTIALS',
  ROLE_MISMATCH: 'ROLE_MISMATCH',
  EMAIL_TAKEN: 'EMAIL_TAKEN',
  INVALID_SESSION: 'INVALID_SESSION',
  NETWORK: 'NETWORK',
};

export class AuthError extends Error {
  constructor(code) {
    super(code);
    this.name = 'AuthError';
    this.code = code;
  }
}

const normalizeEmail = email => email.trim().toLowerCase();

const toSessionUser = ({ id, role, name, email, phone, location }) => ({
  id: String(id),
  role,
  name,
  email,
  phone: phone ?? '',
  location,
  initials: name
    .replace(/^(Dr|Dra)\.?\s+/i, '')
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase())
    .join(''),
  roleKey: `auth.roles.${role}`,
});

async function request(call) {
  try {
    return await call();
  } catch (error) {
    if (error?.response?.status === 404) throw error;
    throw new AuthError(AUTH_ERROR.NETWORK);
  }
}

async function findByEmail(email) {
  const { data } = await request(() =>
    apiClient.get('/users', { params: { email: normalizeEmail(email) } })
  );
  return data[0] ?? null;
}

/**
 * Servicio de autenticación simulada sobre JSON Server.
 * Los componentes nunca dependen de Axios: solo de este contrato.
 * El rol siempre proviene del registro del servidor, nunca del cliente.
 */
export const authService = {
  async login({ email, password, role }) {
    const user = await findByEmail(email);
    const passwordHash = await hashPassword(password);

    if (!user || user.passwordHash !== passwordHash) {
      throw new AuthError(AUTH_ERROR.INVALID_CREDENTIALS);
    }
    if (role && user.role !== role) {
      throw new AuthError(AUTH_ERROR.ROLE_MISMATCH);
    }
    return toSessionUser(user);
  },

  async register({ password, ...profile }) {
    if (!isValidRole(profile.role)) throw new AuthError('INVALID_ROLE');
    if (await findByEmail(profile.email)) {
      throw new AuthError(AUTH_ERROR.EMAIL_TAKEN);
    }

    const newUser = {
      ...profile,
      name: profile.name.trim(),
      email: normalizeEmail(profile.email),
      phone: profile.phone.trim(),
      passwordHash: await hashPassword(password),
      createdAt: new Date().toISOString(),
    };
    const { data } = await request(() => apiClient.post('/users', newUser));
    return toSessionUser(data);
  },

  /**
   * Reconstruye la sesión desde el servidor a partir del id persistido.
   * Si el usuario no existe o su rol no es válido, la sesión es inválida.
   */
  async getSessionUser(userId) {
    let user;
    try {
      ({ data: user } = await request(() =>
        apiClient.get(`/users/${encodeURIComponent(userId)}`)
      ));
    } catch (error) {
      if (error?.response?.status === 404) {
        throw new AuthError(AUTH_ERROR.INVALID_SESSION);
      }
      throw error;
    }
    if (!isValidRole(user?.role)) {
      throw new AuthError(AUTH_ERROR.INVALID_SESSION);
    }
    return toSessionUser(user);
  },
};
