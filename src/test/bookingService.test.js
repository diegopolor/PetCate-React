import { beforeEach, describe, expect, it, vi } from 'vitest';
import apiClient from '../services/apiClient';
import { installFakeBookingsApi } from './fakeBookingsApi';
import { getAvailableTransitions } from '../pages/bookings/utils/bookingRules';
import {
  bookingService,
  exactMatch,
} from '../pages/bookings/services/bookingService';

vi.mock('../services/apiClient', () => ({
  default: { get: vi.fn(), post: vi.fn(), patch: vi.fn(), delete: vi.fn() },
}));

const owner = { userId: '1', role: 'propietario', providerId: null };
const otherOwner = { userId: '3', role: 'propietario', providerId: null };
const provider = { userId: '2', role: 'proveedor', providerId: '2' };

const newInput = (overrides = {}) => ({
  providerId: '2',
  serviceId: 'svc-2-1',
  petId: '1',
  date: '2099-12-30',
  time: '10:30',
  note: ' Traer correa ',
  ...overrides,
});

describe('bookingService', () => {
  let db;

  beforeEach(() => {
    db = installFakeBookingsApi(apiClient);
  });

  describe('consulta y aislamiento', () => {
    it('el propietario solo ve sus reservas, filtradas por su id de sesión', async () => {
      const bookings = await bookingService.getAll(owner);
      expect(bookings.map(b => b.id)).toEqual(['booking-001', 'booking-002']);
      expect(apiClient.get).toHaveBeenCalledWith('/bookings', {
        params: exactMatch({ ownerId: '1' }),
      });
    });

    it('el proveedor solo ve reservas asociadas a su perfil', async () => {
      const bookings = await bookingService.getAll(provider);
      expect(bookings.map(b => b.id).sort()).toEqual([
        'booking-002',
        'booking-003',
      ]);
    });

    it('resuelve el perfil de proveedor desde providers.userId', async () => {
      const actor = await bookingService.resolveActor({
        id: 2,
        role: 'proveedor',
      });
      expect(actor).toEqual({
        userId: '2',
        role: 'proveedor',
        providerId: '2',
      });
    });

    it('un proveedor sin perfil no ve ninguna reserva', async () => {
      const actor = { userId: '9', role: 'proveedor', providerId: null };
      expect(await bookingService.getAll(actor)).toEqual([]);
    });

    it('rechaza consultar una reserva ajena', async () => {
      await expect(
        bookingService.getById('booking-003', owner)
      ).rejects.toMatchObject({ code: 'FORBIDDEN' });
      await expect(
        bookingService.getById('booking-001', provider)
      ).rejects.toMatchObject({ code: 'FORBIDDEN' });
    });

    it('une relaciones y solo expone contacto del propietario al proveedor', async () => {
      const [booking] = await bookingService.withRelations(
        await bookingService.getAll(provider),
        provider
      );
      expect(booking.service.name).toBe('Consulta');
      expect(booking.pet.name).toBeDefined();
      expect(booking.owner).not.toHaveProperty('passwordHash');
      expect(booking.owner).not.toHaveProperty('email');

      const [mine] = await bookingService.withRelations(
        await bookingService.getAll(owner),
        owner
      );
      expect(mine.owner).toBeNull();
    });
  });

  describe('creación', () => {
    it('crea una reserva pendiente con el id del usuario autenticado', async () => {
      const created = await bookingService.create(owner, newInput());
      expect(created).toMatchObject({
        ownerId: '1',
        providerId: '2',
        petId: '1',
        status: 'pending',
        note: 'Traer correa',
      });
      expect(db.bookings).toHaveLength(5);
    });

    it('ignora cualquier ownerId enviado desde el formulario', async () => {
      const created = await bookingService.create(
        owner,
        newInput({ ownerId: '3' })
      );
      expect(created.ownerId).toBe('1');
    });

    it('el proveedor no puede crear reservas', async () => {
      await expect(
        bookingService.create(provider, newInput())
      ).rejects.toMatchObject({ code: 'FORBIDDEN' });
    });

    it('no permite reservar con la mascota de otro propietario', async () => {
      await expect(
        bookingService.create(owner, newInput({ petId: '2' }))
      ).rejects.toMatchObject({ code: 'FORBIDDEN' });
    });

    it('valida campos y fechas pasadas', async () => {
      await expect(
        bookingService.create(owner, newInput({ date: '2020-01-01' }))
      ).rejects.toMatchObject({
        code: 'VALIDATION',
        fields: { date: 'DATE_IN_PAST' },
      });
      await expect(
        bookingService.create(owner, newInput({ petId: '' }))
      ).rejects.toMatchObject({ code: 'VALIDATION' });
    });

    it('rechaza un servicio que no pertenece al proveedor', async () => {
      await expect(
        bookingService.create(owner, newInput({ serviceId: 'svc-1-1' }))
      ).rejects.toMatchObject({ code: 'VALIDATION' });
    });

    it('detecta franjas ocupadas', async () => {
      await expect(
        bookingService.create(
          owner,
          newInput({ date: '2099-12-22', time: '09:00' })
        )
      ).rejects.toMatchObject({ code: 'SLOT_TAKEN' });
      expect(await bookingService.getBookedSlots('2', '2099-12-22')).toEqual([
        '09:00',
      ]);
    });
  });

  describe('estados', () => {
    it('el propietario cancela su reserva con 24 h de anticipación', async () => {
      const result = await bookingService.cancel('booking-001', owner);
      expect(result.status).toBe('cancelled');
    });

    it('no permite cancelar con menos de 24 h', async () => {
      db.bookings[0].date = new Date().toISOString().slice(0, 10);
      db.bookings[0].time = '23:59';
      await expect(
        bookingService.cancel('booking-001', owner)
      ).rejects.toMatchObject({ code: 'CANCELLATION_WINDOW' });
    });

    it('no permite modificar reservas ajenas', async () => {
      await expect(
        bookingService.cancel('booking-003', owner)
      ).rejects.toMatchObject({ code: 'FORBIDDEN' });
      await expect(
        bookingService.updateStatus('booking-004', 'confirmed', provider)
      ).rejects.toMatchObject({ code: 'FORBIDDEN' });
      expect(db.bookings[2].status).toBe('pending');
    });

    it('el proveedor confirma y completa; el propietario no puede completar', async () => {
      await bookingService.updateStatus('booking-003', 'confirmed', provider);
      await bookingService.updateStatus('booking-003', 'completed', provider);
      expect(db.bookings[2].status).toBe('completed');
      await expect(
        bookingService.updateStatus('booking-002', 'completed', owner)
      ).rejects.toMatchObject({ code: 'INVALID_TRANSITION' });
    });

    it('una reserva cancelada no puede confirmarse', async () => {
      await bookingService.cancel('booking-002', owner);
      await expect(
        bookingService.updateStatus('booking-002', 'confirmed', provider)
      ).rejects.toMatchObject({ code: 'INVALID_TRANSITION' });
      const cancelled = { ...db.bookings[1] };
      expect(getAvailableTransitions(cancelled, provider)).toEqual([]);
    });

    it('permite eliminar solo reservas propias ya cerradas', async () => {
      await expect(
        bookingService.remove('booking-001', owner)
      ).rejects.toMatchObject({ code: 'FORBIDDEN' });
      await bookingService.cancel('booking-001', owner);
      await bookingService.remove('booking-001', owner);
      expect(db.bookings.find(b => b.id === 'booking-001')).toBeUndefined();
      await expect(
        bookingService.remove('booking-003', otherOwner).catch(e => {
          throw e;
        })
      ).rejects.toMatchObject({ code: 'FORBIDDEN' });
    });
  });

  describe('errores de API', () => {
    it('traduce fallos de red', async () => {
      apiClient.get.mockRejectedValue(new Error('Network Error'));
      await expect(bookingService.getAll(owner)).rejects.toMatchObject({
        code: 'NETWORK',
      });
    });

    it('traduce 404', async () => {
      await expect(
        bookingService.getById('no-existe', owner)
      ).rejects.toMatchObject({ code: 'NOT_FOUND' });
    });
  });
});
