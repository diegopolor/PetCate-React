import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { GuestRoute } from '../components/common/GuestRoute';
import { ProtectedRoute } from '../components/common/ProtectedRoute';
import { RoleRoute } from '../components/common/RoleRoute';
import { MainLayout } from '../components/layout/MainLayout';
import { BookingsPage } from '../pages/bookings/BookingsPage';
import { HomePage } from '../pages/home/HomePage';
import { InfoPage } from '../pages/info/InfoPage';
import { LoginPage } from '../pages/login/LoginPage';
import { RegisterPage } from '../pages/register/RegisterPage';
import { ROUTE_POLICY } from '../utils/routeAccess';

/**
 * Árbol de rutas de PetCare con layout compartido (sin router, para poder
 * probarlo con MemoryRouter). El acceso a cada ruta se define en ROUTE_POLICY
 * (utils/routeAccess.js).
 */
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route
          path="/info"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={ROUTE_POLICY['/info'].roles}>
                <InfoPage />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/bookings"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={ROUTE_POLICY['/bookings'].roles}>
                <BookingsPage />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/login"
          element={
            <GuestRoute>
              <LoginPage />
            </GuestRoute>
          }
        />
        <Route
          path="/register"
          element={
            <GuestRoute>
              <RegisterPage />
            </GuestRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

/**
 * Enrutador principal de PetCare.
 */
export function AppRouter() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
