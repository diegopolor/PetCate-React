import { fireEvent, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import apiClient from '../../services/apiClient';
import {
  OWNER_EMAIL,
  TEST_PASSWORD,
  buildTestUsers,
  installFakeApi,
} from '../../test/fakeApi';
import { renderApp, typeInto } from '../../test/renderApp';

vi.mock('../../services/apiClient', () => ({
  default: { get: vi.fn(), post: vi.fn() },
}));
vi.mock('../home/HomePage', () => ({
  HomePage: () => <div data-testid="home-page" />,
}));

const submit = () =>
  fireEvent.click(screen.getByRole('button', { name: /Ingresar a PetCare/ }));

describe('LoginPage', () => {
  beforeEach(async () => {
    installFakeApi(apiClient, await buildTestUsers());
    renderApp('/login');
  });

  it('valida campos vacíos sin consultar al servidor', async () => {
    submit();
    expect(
      await screen.findByText('Ingresa tu correo electrónico.')
    ).toBeTruthy();
    expect(screen.getByText('Ingresa tu contraseña.')).toBeTruthy();
    expect(apiClient.get).not.toHaveBeenCalled();
  });

  it('valida el formato del correo', async () => {
    typeInto('Correo electrónico registrado', 'no-es-correo');
    typeInto('Contraseña', TEST_PASSWORD);
    submit();
    expect(
      await screen.findByText('Ingresa un correo electrónico válido.')
    ).toBeTruthy();
    expect(apiClient.get).not.toHaveBeenCalled();
  });

  it('muestra un error con contraseña incorrecta', async () => {
    typeInto('Correo electrónico registrado', OWNER_EMAIL);
    typeInto('Contraseña', 'Incorrecta1');
    submit();
    expect(await screen.findByText(/Credenciales incorrectas/)).toBeTruthy();
    expect(screen.queryByTestId('home-page')).toBeNull();
  });

  it('muestra el mismo error con un correo inexistente', async () => {
    typeInto('Correo electrónico registrado', 'nadie@petcare.co');
    typeInto('Contraseña', TEST_PASSWORD);
    submit();
    expect(await screen.findByText(/Credenciales incorrectas/)).toBeTruthy();
  });

  it('indica cuando el perfil elegido no corresponde a la cuenta', async () => {
    fireEvent.click(screen.getByRole('button', { name: /Proveedor/ }));
    typeInto('Correo electrónico registrado', OWNER_EMAIL);
    typeInto('Contraseña', TEST_PASSWORD);
    submit();
    expect(await screen.findByText(/no corresponde al perfil/)).toBeTruthy();
  });

  it('informa cuando JSON Server no responde y deja reintentar', async () => {
    apiClient.get.mockRejectedValueOnce(new Error('Network Error'));
    typeInto('Correo electrónico registrado', OWNER_EMAIL);
    typeInto('Contraseña', TEST_PASSWORD);
    submit();
    expect(await screen.findByText(/No pudimos conectar/)).toBeTruthy();
    expect(
      screen.getByRole('button', { name: /Ingresar a PetCare/ }).disabled
    ).toBe(false);
  });

  it('alterna la visibilidad de la contraseña', () => {
    const input = screen.getByLabelText('Contraseña');
    expect(input.type).toBe('password');
    fireEvent.click(screen.getByRole('button', { name: 'Mostrar' }));
    expect(input.type).toBe('text');
  });

  it('abre y cierra la vista de recuperación (simulada)', async () => {
    fireEvent.click(screen.getByText('¿Olvidaste tu contraseña?'));
    typeInto('Correo electrónico', OWNER_EMAIL);
    fireEvent.click(
      screen.getByRole('button', { name: 'Enviar enlace de recuperación' })
    );
    expect(await screen.findByText(/Hemos enviado el enlace/)).toBeTruthy();
    fireEvent.click(screen.getByText('← Volver al inicio de sesión'));
    expect(
      await screen.findByRole('heading', { name: 'Iniciar sesión' })
    ).toBeTruthy();
  });
});
