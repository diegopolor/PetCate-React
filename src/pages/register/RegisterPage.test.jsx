import { fireEvent, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import apiClient from '../../services/apiClient';
import {
  OWNER_EMAIL,
  buildTestUsers,
  installFakeApi,
} from '../../test/fakeApi';
import { SESSION_STORAGE_KEY, renderApp, typeInto } from '../../test/renderApp';

vi.mock('../../services/apiClient', () => ({
  default: { get: vi.fn(), post: vi.fn() },
}));
vi.mock('../home/HomePage', () => ({
  HomePage: () => <div data-testid="home-page" />,
}));
vi.mock('../bookings/BookingsPage', () => ({
  BookingsPage: () => <div data-testid="bookings-page" />,
}));

const submit = () =>
  fireEvent.click(
    screen.getByRole('button', { name: /Crear mi cuenta en PetCare/ })
  );

function fillValidForm(overrides = {}) {
  const values = {
    name: 'Camila Rojas',
    email: 'camila@petcare.co',
    phone: '300 111 2222',
    password: 'Clave1234',
    confirm: 'Clave1234',
    ...overrides,
  };
  typeInto(/Nombre/, values.name);
  typeInto('Correo electrónico', values.email);
  typeInto('Teléfono / WhatsApp de notificaciones', values.phone);
  typeInto('Crear Contraseña', values.password);
  typeInto('Confirmar Contraseña', values.confirm);
  fireEvent.click(screen.getByLabelText(/Acepto los términos/));
}

describe('RegisterPage', () => {
  let users;

  beforeEach(async () => {
    users = installFakeApi(apiClient, await buildTestUsers());
    renderApp('/register');
  });

  it('valida los campos obligatorios', async () => {
    submit();
    expect(await screen.findByText('Ingresa tu nombre.')).toBeTruthy();
    expect(screen.getByText('Ingresa tu correo electrónico.')).toBeTruthy();
    expect(screen.getByText('Ingresa tu teléfono.')).toBeTruthy();
    expect(screen.getByText('Ingresa tu contraseña.')).toBeTruthy();
    expect(screen.getByText('Confirma tu contraseña.')).toBeTruthy();
    expect(
      screen.getByText('Debes aceptar los términos para continuar.')
    ).toBeTruthy();
    expect(apiClient.post).not.toHaveBeenCalled();
  });

  it('rechaza correo inválido, contraseña débil y confirmación distinta', async () => {
    fillValidForm({ email: 'mal', password: 'abc', confirm: 'xyz' });
    submit();
    expect(
      await screen.findByText('Ingresa un correo electrónico válido.')
    ).toBeTruthy();
    expect(
      screen.getByText('Mínimo 8 caracteres, una mayúscula y un número.')
    ).toBeTruthy();
    expect(screen.getByText('Las contraseñas no coinciden.')).toBeTruthy();
    expect(apiClient.post).not.toHaveBeenCalled();
  });

  it('muestra el medidor de seguridad de la contraseña', () => {
    typeInto('Crear Contraseña', 'abc');
    expect(screen.getByText(/Contraseña débil/)).toBeTruthy();
    typeInto('Crear Contraseña', 'Abcdefgh');
    expect(screen.getByText(/Seguridad media/)).toBeTruthy();
    typeInto('Crear Contraseña', 'Abcdefg1');
    expect(screen.getByText(/Seguridad óptima/)).toBeTruthy();
  });

  it('rechaza un correo ya registrado', async () => {
    fillValidForm({ email: OWNER_EMAIL });
    submit();
    expect(await screen.findByText(/ya se encuentra registrado/)).toBeTruthy();
    expect(apiClient.post).not.toHaveBeenCalled();
  });

  it('registra a un propietario con el rol propietario y lo lleva a Home', async () => {
    fillValidForm();
    submit();

    expect(await screen.findByTestId('home-page')).toBeTruthy();
    const saved = users.at(-1);
    expect(saved).toMatchObject({
      role: 'propietario',
      email: 'camila@petcare.co',
    });
    expect(saved).not.toHaveProperty('category');
    expect(saved.passwordHash).not.toBe('Clave1234');
    await waitFor(() =>
      expect(localStorage.getItem(SESSION_STORAGE_KEY)).not.toBeNull()
    );
  });

  it('registra a un proveedor con el rol proveedor y lo lleva a su espacio', async () => {
    fireEvent.click(
      screen.getByRole('button', { name: /Soy Proveedor de Servicios/ })
    );
    typeInto('Dirección de atención o cobertura', 'Cra 1 # 2-3');
    fillValidForm({ name: 'Estética Peluditos' });
    submit();

    expect(await screen.findByTestId('bookings-page')).toBeTruthy();
    expect(users.at(-1)).toMatchObject({
      role: 'proveedor',
      address: 'Cra 1 # 2-3',
    });
  });
});
