import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  OWNER_EMAIL,
  PROVIDER_EMAIL,
  TEST_PASSWORD,
  buildTestUsers,
  installFakeApi,
} from '../test/fakeApi';
import apiClient from './apiClient';
import { AUTH_ERROR, authService } from './authService';

vi.mock('./apiClient', () => ({ default: { get: vi.fn(), post: vi.fn() } }));

const expectAuthError = async (promise, code) => {
  await expect(promise).rejects.toMatchObject({ code });
};

describe('authService', () => {
  let users;

  beforeEach(async () => {
    users = installFakeApi(apiClient, await buildTestUsers());
  });

  describe('login', () => {
    it('autentica a un propietario y conserva su rol', async () => {
      const user = await authService.login({
        email: OWNER_EMAIL,
        password: TEST_PASSWORD,
        role: 'propietario',
      });
      expect(user).toMatchObject({ id: '1', role: 'propietario' });
    });

    it('autentica a un proveedor y conserva su rol', async () => {
      const user = await authService.login({
        email: PROVIDER_EMAIL,
        password: TEST_PASSWORD,
        role: 'proveedor',
      });
      expect(user).toMatchObject({ id: '2', role: 'proveedor' });
    });

    it('nunca expone la contraseña ni su hash en la sesión', async () => {
      const user = await authService.login({
        email: OWNER_EMAIL,
        password: TEST_PASSWORD,
      });
      expect(Object.keys(user)).not.toContain('passwordHash');
      expect(Object.keys(user)).not.toContain('password');
    });

    it('ignora mayúsculas y espacios en el correo', async () => {
      const user = await authService.login({
        email: `  ${OWNER_EMAIL.toUpperCase()} `,
        password: TEST_PASSWORD,
      });
      expect(user.id).toBe('1');
    });

    it('rechaza una contraseña incorrecta', async () => {
      await expectAuthError(
        authService.login({ email: OWNER_EMAIL, password: 'Incorrecta1' }),
        AUTH_ERROR.INVALID_CREDENTIALS
      );
    });

    it('rechaza un correo inexistente', async () => {
      await expectAuthError(
        authService.login({
          email: 'nadie@petcare.co',
          password: TEST_PASSWORD,
        }),
        AUTH_ERROR.INVALID_CREDENTIALS
      );
    });

    it('rechaza un perfil que no corresponde al rol de la cuenta', async () => {
      await expectAuthError(
        authService.login({
          email: OWNER_EMAIL,
          password: TEST_PASSWORD,
          role: 'proveedor',
        }),
        AUTH_ERROR.ROLE_MISMATCH
      );
    });

    it('reporta errores de red', async () => {
      apiClient.get.mockRejectedValueOnce(new Error('Network Error'));
      await expectAuthError(
        authService.login({ email: OWNER_EMAIL, password: TEST_PASSWORD }),
        AUTH_ERROR.NETWORK
      );
    });
  });

  describe('register', () => {
    const profile = {
      role: 'proveedor',
      name: '  Estética Peluditos ',
      location: 'Suba, Bogotá',
      email: 'Nuevo@Petcare.co',
      phone: '300 111 2222',
      password: 'Clave1234',
    };

    it('crea el usuario con el rol elegido y la contraseña con hash', async () => {
      const session = await authService.register(profile);
      const saved = users.at(-1);

      expect(session).toMatchObject({
        role: 'proveedor',
        email: 'nuevo@petcare.co',
        name: 'Estética Peluditos',
      });
      expect(saved.passwordHash).toMatch(/^[0-9a-f]{64}$/);
      expect(saved.passwordHash).not.toBe('Clave1234');
      expect(saved).not.toHaveProperty('password');
    });

    it('permite iniciar sesión con la cuenta recién creada', async () => {
      await authService.register(profile);
      const user = await authService.login({
        email: 'nuevo@petcare.co',
        password: 'Clave1234',
        role: 'proveedor',
      });
      expect(user.role).toBe('proveedor');
    });

    it('evita registros duplicados por correo', async () => {
      await expectAuthError(
        authService.register({ ...profile, email: OWNER_EMAIL.toUpperCase() }),
        AUTH_ERROR.EMAIL_TAKEN
      );
      expect(apiClient.post).not.toHaveBeenCalled();
    });

    it('rechaza roles no permitidos', async () => {
      await expect(
        authService.register({ ...profile, role: 'admin' })
      ).rejects.toMatchObject({ code: 'INVALID_ROLE' });
      expect(apiClient.post).not.toHaveBeenCalled();
    });
  });

  describe('getSessionUser', () => {
    it('reconstruye la sesión con el rol del servidor', async () => {
      await expect(authService.getSessionUser('2')).resolves.toMatchObject({
        id: '2',
        role: 'proveedor',
      });
    });

    it('invalida la sesión si el usuario no existe', async () => {
      await expectAuthError(
        authService.getSessionUser('999'),
        AUTH_ERROR.INVALID_SESSION
      );
    });

    it('invalida la sesión si el rol guardado no es válido', async () => {
      users[0].role = 'admin';
      await expectAuthError(
        authService.getSessionUser('1'),
        AUTH_ERROR.INVALID_SESSION
      );
    });

    it('propaga los errores de red sin invalidar la sesión', async () => {
      apiClient.get.mockRejectedValueOnce(new Error('Network Error'));
      await expectAuthError(
        authService.getSessionUser('1'),
        AUTH_ERROR.NETWORK
      );
    });
  });
});
