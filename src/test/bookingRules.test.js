import { describe, expect, it } from 'vitest';
import {
  BOOKING_STATUS,
  canDelete,
  getAvailableTransitions,
  getTransitionError,
  hasCancellationNotice,
  isBookingOwnedBy,
} from '../pages/bookings/utils/bookingRules';

const owner = { userId: '1', role: 'propietario', providerId: null };
const otherOwner = { userId: '3', role: 'propietario', providerId: null };
const provider = { userId: '2', role: 'proveedor', providerId: '2' };
const otherProvider = { userId: '4', role: 'proveedor', providerId: '4' };
const noProfile = { userId: '9', role: 'proveedor', providerId: null };

const NOW = new Date('2026-12-10T10:00:00');
const booking = (overrides = {}) => ({
  id: 'booking-001',
  ownerId: '1',
  providerId: '2',
  date: '2026-12-20',
  time: '10:30',
  status: BOOKING_STATUS.PENDING,
  ...overrides,
});

describe('bookingRules', () => {
  describe('isBookingOwnedBy', () => {
    it('reconoce al propietario y al proveedor de la reserva', () => {
      expect(isBookingOwnedBy(booking(), owner)).toBe(true);
      expect(isBookingOwnedBy(booking(), provider)).toBe(true);
    });

    it('rechaza a otros usuarios, perfiles ausentes y actores nulos', () => {
      expect(isBookingOwnedBy(booking(), otherOwner)).toBe(false);
      expect(isBookingOwnedBy(booking(), otherProvider)).toBe(false);
      expect(isBookingOwnedBy(booking(), noProfile)).toBe(false);
      expect(isBookingOwnedBy(booking(), null)).toBe(false);
      expect(isBookingOwnedBy(null, owner)).toBe(false);
    });

    it('compara ids numéricos y de texto por igual', () => {
      expect(isBookingOwnedBy(booking({ ownerId: 1 }), owner)).toBe(true);
    });
  });

  describe('hasCancellationNotice', () => {
    it('exige al menos 24 horas de anticipación', () => {
      expect(hasCancellationNotice(booking(), NOW)).toBe(true);
      expect(hasCancellationNotice(booking({ date: '2026-12-11' }), NOW)).toBe(
        true
      );
      expect(
        hasCancellationNotice(
          booking({ date: '2026-12-10', time: '16:00' }),
          NOW
        )
      ).toBe(false);
    });
  });

  describe('getTransitionError', () => {
    it('permite al propietario cancelar pendientes y confirmadas', () => {
      for (const status of ['pending', 'confirmed']) {
        expect(
          getTransitionError(booking({ status }), 'cancelled', owner, NOW)
        ).toBeNull();
      }
    });

    it('impide al propietario completar, confirmar o rechazar', () => {
      for (const next of ['completed', 'confirmed', 'rejected']) {
        expect(getTransitionError(booking(), next, owner, NOW)).toBe(
          'INVALID_TRANSITION'
        );
      }
    });

    it('aplica la ventana de cancelación solo al propietario', () => {
      const soon = booking({ date: '2026-12-10', time: '16:00' });
      expect(getTransitionError(soon, 'cancelled', owner, NOW)).toBe(
        'CANCELLATION_WINDOW'
      );
    });

    it('permite al proveedor confirmar, rechazar y completar', () => {
      expect(
        getTransitionError(booking(), 'confirmed', provider, NOW)
      ).toBeNull();
      expect(
        getTransitionError(booking(), 'rejected', provider, NOW)
      ).toBeNull();
      expect(
        getTransitionError(
          booking({ status: 'confirmed' }),
          'completed',
          provider,
          NOW
        )
      ).toBeNull();
    });

    it('impide al proveedor completar una pendiente o cancelar', () => {
      expect(getTransitionError(booking(), 'completed', provider, NOW)).toBe(
        'INVALID_TRANSITION'
      );
      expect(getTransitionError(booking(), 'cancelled', provider, NOW)).toBe(
        'INVALID_TRANSITION'
      );
    });

    it('no admite transiciones desde estados finales', () => {
      for (const status of ['cancelled', 'rejected', 'completed']) {
        for (const actor of [owner, provider]) {
          for (const next of Object.values(BOOKING_STATUS)) {
            expect(
              getTransitionError(booking({ status }), next, actor, NOW)
            ).toBe('INVALID_TRANSITION');
          }
        }
      }
    });

    it('devuelve FORBIDDEN para reservas ajenas', () => {
      expect(getTransitionError(booking(), 'cancelled', otherOwner, NOW)).toBe(
        'FORBIDDEN'
      );
      expect(
        getTransitionError(booking(), 'confirmed', otherProvider, NOW)
      ).toBe('FORBIDDEN');
    });
  });

  describe('getAvailableTransitions', () => {
    it('lista solo las acciones válidas para el actor', () => {
      expect(getAvailableTransitions(booking(), owner, NOW)).toEqual([
        'cancelled',
      ]);
      expect(getAvailableTransitions(booking(), provider, NOW)).toEqual([
        'confirmed',
        'rejected',
      ]);
      expect(
        getAvailableTransitions(booking({ status: 'confirmed' }), provider, NOW)
      ).toEqual(['completed']);
    });

    it('oculta la cancelación fuera de plazo y las reservas ajenas', () => {
      const soon = booking({ date: '2026-12-10', time: '16:00' });
      expect(getAvailableTransitions(soon, owner, NOW)).toEqual([]);
      expect(getAvailableTransitions(booking(), otherOwner, NOW)).toEqual([]);
    });
  });

  describe('canDelete', () => {
    it('solo el propietario puede borrar sus reservas cerradas', () => {
      expect(canDelete(booking({ status: 'cancelled' }), owner)).toBe(true);
      expect(canDelete(booking({ status: 'rejected' }), owner)).toBe(true);
      expect(canDelete(booking({ status: 'pending' }), owner)).toBe(false);
      expect(canDelete(booking({ status: 'completed' }), owner)).toBe(false);
      expect(canDelete(booking({ status: 'cancelled' }), provider)).toBe(false);
      expect(canDelete(booking({ status: 'cancelled' }), otherOwner)).toBe(
        false
      );
    });
  });
});
