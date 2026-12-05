import { fireEvent, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import apiClient from '../services/apiClient';
import {
  OWNER_EMAIL,
  PROVIDER_EMAIL,
  TEST_PASSWORD,
  buildTestUsers,
  installFakeApi,
} from '../test/fakeApi';
import {
  SESSION_STORAGE_KEY,
  renderApp,
  storeSession,
  typeInto,
} from '../test/renderApp';

vi.mock('../services/apiClient', () => ({
  default: { get: vi.fn(), post: vi.fn() },
}));
vi.mock('../pages/home/HomePage', () => ({
  HomePage: () => <div data-testid="home-page" />,
}));
vi.mock('../pages/info/InfoPage', () => ({
  InfoPage: () => <div data-testid="info-page" />,
}));
vi.mock('../pages/bookings/BookingsPage', () => ({
  BookingsPage: () => <div data-testid="bookings-page" />,
}));

const OWNER_ID = '1';
const PROVIDER_ID = '2';

const expectPage = page => screen.findByTestId(`${page}-page`);
const expectLogin = () =>
  screen.findByRole('heading', { name: 'Iniciar sesión' });

async function submitLogin({ email, password, role }) {
  if (role === 'proveedor') {
    fireEvent.click(screen.getByRole('button', { name: /Proveedor/ }));
  }
  typeInto('Correo electrónico registrado', email);
  typeInto('Contraseña', password);
  fireEvent.click(screen.getByRole('button', { name: /Ingresar a PetCare/ }));
}

describe('autorización de rutas', () => {
  let users;

  beforeEach(async () => {
    users = installFakeApi(apiClient, await buildTestUsers());
  });

  describe('usuario sin autenticar', () => {
    it('puede ver Home', async () => {
      renderApp('/');
      expect(await expectPage('home')).toBeTruthy();
    });

    it.each(['/info', '/bookings', '/bookings?sub=provider'])(
      'es enviado a Login al abrir la ruta privada %s',
      async path => {
        renderApp(path);
        expect(await expectLogin()).toBeTruthy();
        expect(screen.queryByTestId('info-page')).toBeNull();
        expect(screen.queryByTestId('bookings-page')).toBeNull();
      }
    );

    it('puede abrir Login y Register', async () => {
      renderApp('/register');
      expect(
        await screen.findByText('Únete a la comunidad PetCare')
      ).toBeTruthy();
    });
  });

  describe('propietario', () => {
    beforeEach(() => storeSession(OWNER_ID));

    it('accede a Home, Info y Bookings', async () => {
      for (const page of ['/', '/info', '/bookings']) {
        const { unmount } = renderApp(page);
        expect(
          await expectPage(
            { '/': 'home', '/info': 'info', '/bookings': 'bookings' }[page]
          )
        ).toBeTruthy();
        unmount();
      }
    });

    it.each(['/login', '/register'])(
      'es enviado a su inicio si abre %s con sesión',
      async path => {
        renderApp(path);
        expect(await expectPage('home')).toBeTruthy();
      }
    );

    it('muestra Mis Mascotas en la navegación', async () => {
      renderApp('/');
      await expectPage('home');
      await waitFor(() =>
        expect(screen.getAllByText('Mis Mascotas').length).toBeGreaterThan(0)
      );
    });
  });

  describe('proveedor', () => {
    beforeEach(() => storeSession(PROVIDER_ID));

    it('es redirigido desde la ruta exclusiva del propietario (/info)', async () => {
      renderApp('/info');
      expect(await expectPage('bookings')).toBeTruthy();
      expect(screen.queryByTestId('info-page')).toBeNull();
    });

    it('accede a Home y a Bookings', async () => {
      renderApp('/bookings?sub=provider');
      expect(await expectPage('bookings')).toBeTruthy();
    });

    it.each(['/login', '/register'])(
      'es enviado a su espacio de gestión si abre %s con sesión',
      async path => {
        renderApp(path);
        expect(await expectPage('bookings')).toBeTruthy();
      }
    );

    it('no ve el enlace Mis Mascotas en la navegación', async () => {
      renderApp('/bookings');
      await expectPage('bookings');
      await waitFor(() =>
        expect(screen.getByText('Cerrar sesión')).toBeTruthy()
      );
      expect(screen.queryByText('Mis Mascotas')).toBeNull();
    });
  });

  describe('sesión', () => {
    it('persiste tras recargar: el acceso directo a una URL privada funciona', async () => {
      storeSession(OWNER_ID);
      renderApp('/bookings');
      expect(await expectPage('bookings')).toBeTruthy();
    });

    it('el rol guardado en localStorage no concede privilegios', async () => {
      storeSession(PROVIDER_ID, { role: 'propietario' });
      renderApp('/info');
      expect(await expectPage('bookings')).toBeTruthy();
      expect(screen.queryByTestId('info-page')).toBeNull();
    });

    it('el rol del servidor prevalece aunque se guarde otro', async () => {
      storeSession(OWNER_ID, { role: 'proveedor' });
      renderApp('/login');
      expect(await expectPage('home')).toBeTruthy();
    });

    it('limpia una sesión inválida y solicita autenticación', async () => {
      storeSession('999');
      renderApp('/bookings');
      expect(await expectLogin()).toBeTruthy();
      expect(localStorage.getItem(SESSION_STORAGE_KEY)).toBeNull();
    });

    it('un rol inválido en el servidor invalida la sesión', async () => {
      users[0].role = 'admin';
      storeSession(OWNER_ID);
      renderApp('/info');
      expect(await expectLogin()).toBeTruthy();
      expect(localStorage.getItem(SESSION_STORAGE_KEY)).toBeNull();
    });

    it('cerrar sesión limpia el estado y bloquea las rutas privadas', async () => {
      storeSession(OWNER_ID);
      renderApp('/bookings');
      await expectPage('bookings');

      fireEvent.click(await screen.findByText('Cerrar sesión'));

      expect(await expectLogin()).toBeTruthy();
      expect(localStorage.getItem(SESSION_STORAGE_KEY)).toBeNull();
      expect(screen.queryByTestId('bookings-page')).toBeNull();
    });

    it('no genera bucles de redirección entre rutas protegidas', async () => {
      storeSession(PROVIDER_ID);
      renderApp('/info');
      await expectPage('bookings');
      expect(apiClient.get).toHaveBeenCalledTimes(1);
    });
  });

  describe('flujo de login', () => {
    it('vuelve a la ruta privada solicitada tras iniciar sesión', async () => {
      renderApp('/bookings');
      await expectLogin();
      await submitLogin({ email: OWNER_EMAIL, password: TEST_PASSWORD });
      expect(await expectPage('bookings')).toBeTruthy();
    });

    it('un propietario entra a Home', async () => {
      renderApp('/login');
      await submitLogin({ email: OWNER_EMAIL, password: TEST_PASSWORD });
      expect(await expectPage('home')).toBeTruthy();
      expect(JSON.parse(localStorage.getItem(SESSION_STORAGE_KEY))).toEqual({
        userId: OWNER_ID,
      });
    });

    it('un proveedor entra a su espacio de gestión', async () => {
      renderApp('/login');
      await submitLogin({
        email: PROVIDER_EMAIL,
        password: TEST_PASSWORD,
        role: 'proveedor',
      });
      expect(await expectPage('bookings')).toBeTruthy();
    });

    it('no permite entrar a una ruta de otro rol aunque se haya solicitado', async () => {
      renderApp('/info');
      await expectLogin();
      await submitLogin({
        email: PROVIDER_EMAIL,
        password: TEST_PASSWORD,
        role: 'proveedor',
      });
      expect(await expectPage('bookings')).toBeTruthy();
      expect(screen.queryByTestId('info-page')).toBeNull();
    });
  });
});
