import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { AppRoutes } from '../routes/AppRouter';

export const SESSION_STORAGE_KEY = 'petcare_session';

export const storeSession = (userId, extra = {}) =>
  localStorage.setItem(
    SESSION_STORAGE_KEY,
    JSON.stringify({ userId, ...extra })
  );

/**
 * Renderiza el árbol de rutas real con AuthProvider y un MemoryRouter.
 */
export function renderApp(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </MemoryRouter>
  );
}

export const typeInto = (label, value) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
