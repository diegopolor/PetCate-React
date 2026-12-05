import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AuthProvider } from './AuthContext';
import { AUTH_ERROR, AuthError } from '../services/authService';
import { authStorage } from '../services/authStorage';
import { useAuth } from './useAuth';

function Probe() {
  const { user, isLoading, logout } = useAuth();
  if (isLoading) return <p>loading</p>;
  return (
    <div>
      <p data-testid="role">{user?.role ?? 'anonimo'}</p>
      <button onClick={logout}>salir</button>
    </div>
  );
}

const renderWith = service =>
  render(
    <AuthProvider service={service}>
      <Probe />
    </AuthProvider>
  );

describe('AuthProvider / authStorage', () => {
  it('solo persiste el id del usuario, nunca el rol ni la contraseña', () => {
    authStorage.save('2', true);
    expect(JSON.parse(localStorage.getItem('petcare_session'))).toEqual({
      userId: '2',
    });
  });

  it('ignora cualquier rol manipulado al cargar la sesión', () => {
    localStorage.setItem(
      'petcare_session',
      JSON.stringify({ userId: '2', role: 'proveedor', passwordHash: 'x' })
    );
    expect(authStorage.load()).toEqual({ userId: '2' });
  });

  it('descarta valores corruptos del almacenamiento', () => {
    localStorage.setItem('petcare_session', '{no-es-json');
    expect(authStorage.load()).toBeNull();
  });

  it('usa sessionStorage cuando no se mantiene la sesión', () => {
    authStorage.save('1', false);
    expect(localStorage.getItem('petcare_session')).toBeNull();
    expect(authStorage.load()).toEqual({ userId: '1' });
  });

  it('toma el rol del servicio, no del almacenamiento', async () => {
    localStorage.setItem(
      'petcare_session',
      JSON.stringify({ userId: '1', role: 'proveedor' })
    );
    const service = {
      getSessionUser: vi
        .fn()
        .mockResolvedValue({ id: '1', role: 'propietario' }),
    };
    renderWith(service);
    await waitFor(() =>
      expect(screen.getByTestId('role').textContent).toBe('propietario')
    );
    expect(service.getSessionUser).toHaveBeenCalledWith('1');
  });

  it('con sesión inválida limpia el almacenamiento y queda como anónimo', async () => {
    localStorage.setItem('petcare_session', JSON.stringify({ userId: '9' }));
    const service = {
      getSessionUser: vi
        .fn()
        .mockRejectedValue(new AuthError(AUTH_ERROR.INVALID_SESSION)),
    };
    renderWith(service);
    await waitFor(() =>
      expect(screen.getByTestId('role').textContent).toBe('anonimo')
    );
    expect(localStorage.getItem('petcare_session')).toBeNull();
  });

  it('ante un error de red no autentica pero conserva la sesión guardada', async () => {
    localStorage.setItem('petcare_session', JSON.stringify({ userId: '1' }));
    const service = {
      getSessionUser: vi
        .fn()
        .mockRejectedValue(new AuthError(AUTH_ERROR.NETWORK)),
    };
    renderWith(service);
    await waitFor(() =>
      expect(screen.getByTestId('role').textContent).toBe('anonimo')
    );
    expect(localStorage.getItem('petcare_session')).not.toBeNull();
  });

  it('cerrar sesión limpia el usuario y el almacenamiento', async () => {
    localStorage.setItem('petcare_session', JSON.stringify({ userId: '1' }));
    const service = {
      getSessionUser: vi
        .fn()
        .mockResolvedValue({ id: '1', role: 'propietario' }),
    };
    renderWith(service);
    await waitFor(() =>
      expect(screen.getByTestId('role').textContent).toBe('propietario')
    );
    screen.getByText('salir').click();
    await waitFor(() =>
      expect(screen.getByTestId('role').textContent).toBe('anonimo')
    );
    expect(localStorage.getItem('petcare_session')).toBeNull();
  });
});
