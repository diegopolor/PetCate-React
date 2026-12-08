import { describe, expect, it } from 'vitest';
import {
  MAX_NOTE_LENGTH,
  formatBookingCode,
  formatPet,
  formatTime12h,
  getErrorMessage,
  getTomorrow,
  toDateInputValue,
  validateBookingInput,
} from '../pages/bookings/utils/bookingHelpers';

const NOW = new Date('2026-12-10T10:00:00');
const validInput = (overrides = {}) => ({
  providerId: '2',
  serviceId: 'svc-2-1',
  petId: '1',
  date: '2026-12-20',
  time: '10:30',
  note: 'Traer correa',
  ...overrides,
});

describe('bookingHelpers', () => {
  it('formatea horas en formato de 12 horas', () => {
    expect(formatTime12h('09:00')).toBe('09:00 AM');
    expect(formatTime12h('12:00')).toBe('12:00 PM');
    expect(formatTime12h('14:30')).toBe('02:30 PM');
    expect(formatTime12h('00:15')).toBe('12:15 AM');
  });

  it('genera códigos legibles para ids propios y de JSON Server', () => {
    expect(formatBookingCode('booking-001')).toBe('#PC-001');
    expect(formatBookingCode('XQZNtI_tmqQ')).toBe('#PC-_TMQQ');
  });

  it('formatea fechas locales y calcula mañana', () => {
    expect(toDateInputValue(new Date(2026, 11, 8, 23, 30))).toBe('2026-12-08');
    expect(getTomorrow(new Date(2026, 11, 31, 12))).toBe('2027-01-01');
  });

  it('formatea la mascota y tolera valores nulos', () => {
    expect(formatPet({ emoji: '🐶', name: 'Luna' })).toBe('🐶 Luna');
    expect(formatPet(null)).toBe('—');
  });

  it('traduce códigos de error con respaldo genérico', () => {
    expect(getErrorMessage({ code: 'SLOT_TAKEN' })).toMatch(/ya fue reservado/);
    expect(getErrorMessage({ code: 'RARO' })).toMatch(/inesperado/);
    expect(getErrorMessage(null)).toMatch(/inesperado/);
  });

  describe('validateBookingInput', () => {
    it('acepta una reserva válida', () => {
      expect(validateBookingInput(validInput(), NOW)).toEqual({});
    });

    it('exige proveedor, servicio, mascota y fecha', () => {
      expect(
        validateBookingInput(
          validInput({ providerId: '', serviceId: '', petId: '', date: '' }),
          NOW
        )
      ).toEqual({
        providerId: 'PROVIDER_REQUIRED',
        serviceId: 'SERVICE_REQUIRED',
        petId: 'PET_REQUIRED',
        date: 'DATE_REQUIRED',
      });
    });

    it('rechaza horarios fuera de las franjas definidas', () => {
      expect(validateBookingInput(validInput({ time: '11:11' }), NOW)).toEqual({
        time: 'TIME_REQUIRED',
      });
    });

    it('rechaza fechas y horas pasadas', () => {
      expect(
        validateBookingInput(validInput({ date: '2026-12-09' }), NOW).date
      ).toBe('DATE_IN_PAST');
      expect(
        validateBookingInput(
          validInput({ date: '2026-12-10', time: '09:00' }),
          NOW
        ).date
      ).toBe('DATE_IN_PAST');
    });

    it('limita la longitud de la nota', () => {
      const note = 'a'.repeat(MAX_NOTE_LENGTH + 1);
      expect(validateBookingInput(validInput({ note }), NOW)).toEqual({
        note: 'NOTE_TOO_LONG',
      });
      expect(
        validateBookingInput(
          validInput({ note: 'a'.repeat(MAX_NOTE_LENGTH) }),
          NOW
        )
      ).toEqual({});
    });
  });
});
