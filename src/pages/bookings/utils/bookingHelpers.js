import { BOOKING_STATUS, getBookingStart } from './bookingRules';

export const TIME_SLOTS = ['09:00', '10:30', '12:00', '14:30', '16:00'];
export const OWNER_VIEWS = {
  NEW: 'booking',
  MINE: 'mybookings',
};

export const MAX_NOTE_LENGTH = 200;

export const STATUS_LABELS = {
  [BOOKING_STATUS.PENDING]: 'Pendiente',
  [BOOKING_STATUS.CONFIRMED]: 'Confirmada',
  [BOOKING_STATUS.REJECTED]: 'Rechazada',
  [BOOKING_STATUS.CANCELLED]: 'Cancelada',
  [BOOKING_STATUS.COMPLETED]: 'Completada',
};

export const ERROR_MESSAGES = {
  FORBIDDEN: 'No tienes permiso para realizar esta operación.',
  NOT_FOUND: 'La reserva no existe o ya fue eliminada.',
  INVALID_TRANSITION: 'El estado actual de la reserva no permite esta acción.',
  CANCELLATION_WINDOW:
    'Solo puedes cancelar con al menos 24 horas de anticipación.',
  SLOT_TAKEN: 'Ese horario ya fue reservado. Elige otro bloque.',
  VALIDATION: 'Revisa los datos del formulario.',
  NETWORK: 'No se pudo conectar con el servidor. Inténtalo de nuevo.',
  UNKNOWN: 'Ocurrió un error inesperado.',
};

export const VALIDATION_MESSAGES = {
  PROVIDER_REQUIRED: 'Selecciona un proveedor.',
  SERVICE_REQUIRED: 'Selecciona un servicio.',
  PET_REQUIRED: 'Selecciona una mascota.',
  DATE_REQUIRED: 'Selecciona una fecha.',
  TIME_REQUIRED: 'Selecciona un horario.',
  DATE_IN_PAST: 'La fecha y hora deben ser posteriores a este momento.',
  NOTE_TOO_LONG: `La nota no puede superar ${MAX_NOTE_LENGTH} caracteres.`,
};

export const SUCCESS_MESSAGES = {
  created: 'Reserva registrada correctamente.',
  [BOOKING_STATUS.CANCELLED]: 'La reserva fue cancelada.',
  [BOOKING_STATUS.CONFIRMED]: 'La reserva fue confirmada.',
  [BOOKING_STATUS.REJECTED]: 'La solicitud fue rechazada.',
  [BOOKING_STATUS.COMPLETED]: 'La reserva fue marcada como completada.',
};

/** "14:30" -> "02:30 PM" */
export function formatTime12h(time) {
  const [hours, minutes] = time.split(':').map(Number);
  const hour12 = hours % 12 || 12;
  const period = hours >= 12 ? 'PM' : 'AM';
  return `${String(hour12).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${period}`;
}

/** "booking-001" -> "#PC-001"; ids generados por JSON Server -> últimos 5 caracteres. */
export const formatBookingCode = id => {
  const value = String(id);
  return /^booking-/.test(value)
    ? `#PC-${value.replace(/^booking-/, '')}`
    : `#PC-${value.slice(-5).toUpperCase()}`;
};

export function toDateInputValue(date) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

export function getTomorrow(now = new Date()) {
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  return toDateInputValue(tomorrow);
}

export const formatPet = pet => (pet ? `${pet.emoji} ${pet.name}` : '—');

export const getErrorMessage = error =>
  ERROR_MESSAGES[error?.code] ?? ERROR_MESSAGES.UNKNOWN;

/**
 * Valida una nueva reserva. Devuelve `{ campo: mensaje }`, vacío si es válida.
 */
export function validateBookingInput(input, now = new Date()) {
  const errors = {};
  if (!input.providerId) errors.providerId = 'PROVIDER_REQUIRED';
  if (!input.serviceId) errors.serviceId = 'SERVICE_REQUIRED';
  if (!input.petId) errors.petId = 'PET_REQUIRED';
  if (!input.date) errors.date = 'DATE_REQUIRED';
  else if (!TIME_SLOTS.includes(input.time)) errors.time = 'TIME_REQUIRED';
  else if (getBookingStart(input) <= now) errors.date = 'DATE_IN_PAST';
  if ((input.note ?? '').length > MAX_NOTE_LENGTH) {
    errors.note = 'NOTE_TOO_LONG';
  }
  return errors;
}
