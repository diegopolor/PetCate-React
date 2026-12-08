import { fireEvent, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import apiClient from '../services/apiClient';
import { installFakeBookingsApi } from './fakeBookingsApi';
import { renderApp, storeSession } from './renderApp';

vi.mock('../services/apiClient', () => ({
  default: { get: vi.fn(), post: vi.fn(), patch: vi.fn(), delete: vi.fn() },
}));

describe('BookingsPage', () => {
  let db;

  beforeEach(() => {
    db = installFakeBookingsApi(apiClient);
  });

  describe('propietario', () => {
    beforeEach(() => storeSession('1'));

    it('solo muestra sus pestañas y sus reservas', async () => {
      renderApp('/bookings?sub=mybookings');
      expect(await screen.findByText('#PC-001')).toBeTruthy();
      expect(screen.getByText('#PC-002')).toBeTruthy();
      expect(screen.queryByText('#PC-003')).toBeNull();
      expect(screen.queryByText('#PC-004')).toBeNull();
      expect(screen.getByText('1. Agendar Cita')).toBeTruthy();
      expect(screen.queryByText('Panel del Proveedor')).toBeNull();
    });

    it('cancela una reserva con confirmación y actualiza el estado', async () => {
      renderApp('/bookings?sub=mybookings');
      await screen.findByText('#PC-001');
      fireEvent.click(screen.getAllByText('Cancelar reserva')[0]);
      fireEvent.click(screen.getByText('Sí, cancelar'));
      expect(await screen.findByText('La reserva fue cancelada.')).toBeTruthy();
      expect(db.bookings[0].status).toBe('cancelled');
    });

    it('crea una reserva desde el asistente', async () => {
      renderApp('/bookings');
      const confirm = await screen.findByText(
        '✔ Confirmar y Registrar Reserva'
      );
      await waitFor(() =>
        expect(screen.getByLabelText(/Mascota que recibirá/).value).toBe('1')
      );
      fireEvent.click(confirm);
      expect(
        await screen.findByText('Reserva registrada correctamente.')
      ).toBeTruthy();
      expect(db.bookings).toHaveLength(5);
      expect(db.bookings[4].ownerId).toBe('1');
    });

    it('muestra error de conexión con opción de reintentar', async () => {
      apiClient.get.mockImplementation(async url => {
        if (url.startsWith('/users')) return { data: db.users[0] };
        throw new Error('Network Error');
      });
      renderApp('/bookings?sub=mybookings');
      expect(await screen.findByText(/No se pudo conectar/)).toBeTruthy();
      expect(screen.getByText('Reintentar')).toBeTruthy();
    });
  });

  describe('proveedor', () => {
    beforeEach(() => storeSession('2'));

    it('solo ve solicitudes asociadas a su perfil', async () => {
      renderApp('/bookings');
      expect(await screen.findByText('#PC-002')).toBeTruthy();
      expect(screen.getByText('#PC-003')).toBeTruthy();
      expect(screen.queryByText('#PC-001')).toBeNull();
      expect(screen.queryByText('#PC-004')).toBeNull();
      expect(screen.queryByText('1. Agendar Cita')).toBeNull();
      expect(screen.getByText('👤 Otro Dueño')).toBeTruthy();
    });

    it('confirma una solicitud pendiente', async () => {
      renderApp('/bookings');
      const row = (await screen.findByText('#PC-003')).closest('tr');
      fireEvent.click(within(row).getByText('✔ Confirmar turno'));
      expect(
        await screen.findByText('La reserva fue confirmada.')
      ).toBeTruthy();
      expect(db.bookings[2].status).toBe('confirmed');
    });
  });
});
