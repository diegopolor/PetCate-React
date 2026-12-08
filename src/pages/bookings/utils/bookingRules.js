import { ROLES } from '../../../utils/roles';

export const BOOKING_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  REJECTED: 'rejected',
  CANCELLED: 'cancelled',
  COMPLETED: 'completed',
};

/** Estados que ocupan una franja horaria del proveedor. */
export const SLOT_BLOCKING_STATUSES = [
  BOOKING_STATUS.PENDING,
  BOOKING_STATUS.CONFIRMED,
];

/** Estados que no generan ingresos ni ocupan agenda. */
export const INACTIVE_STATUSES = [
  BOOKING_STATUS.CANCELLED,
  BOOKING_STATUS.REJECTED,
];

export const CANCELLATION_NOTICE_HOURS = 24;

/**
 * Transiciones permitidas por rol y estado actual. Única fuente de verdad de
 * las reglas de negocio: el propietario solo cancela; el proveedor gestiona
 * la solicitud (confirmar, rechazar, completar).
 */
const TRANSITIONS = {
  [ROLES.OWNER]: {
    [BOOKING_STATUS.PENDING]: [BOOKING_STATUS.CANCELLED],
    [BOOKING_STATUS.CONFIRMED]: [BOOKING_STATUS.CANCELLED],
  },
  [ROLES.PROVIDER]: {
    [BOOKING_STATUS.PENDING]: [
      BOOKING_STATUS.CONFIRMED,
      BOOKING_STATUS.REJECTED,
    ],
    [BOOKING_STATUS.CONFIRMED]: [BOOKING_STATUS.COMPLETED],
  },
};

export const getBookingStart = ({ date, time }) =>
  new Date(`${date}T${time}:00`);

/**
 * `actor` se deriva siempre de la sesión: { userId, role, providerId }.
 */
export function isBookingOwnedBy(booking, actor) {
  if (!booking || !actor) return false;
  if (actor.role === ROLES.OWNER) {
    return String(booking.ownerId) === String(actor.userId);
  }
  if (actor.role === ROLES.PROVIDER) {
    return (
      actor.providerId != null &&
      String(booking.providerId) === String(actor.providerId)
    );
  }
  return false;
}

export function hasCancellationNotice(booking, now = new Date()) {
  return (getBookingStart(booking) - now) / 36e5 >= CANCELLATION_NOTICE_HOURS;
}

/** Motivo por el que la transición no es válida, o `null` si se permite. */
export function getTransitionError(booking, nextStatus, actor, now) {
  if (!isBookingOwnedBy(booking, actor)) return 'FORBIDDEN';
  const allowed = TRANSITIONS[actor.role]?.[booking.status] ?? [];
  if (!allowed.includes(nextStatus)) return 'INVALID_TRANSITION';
  if (
    actor.role === ROLES.OWNER &&
    nextStatus === BOOKING_STATUS.CANCELLED &&
    !hasCancellationNotice(booking, now)
  ) {
    return 'CANCELLATION_WINDOW';
  }
  return null;
}

export function getAvailableTransitions(booking, actor, now) {
  if (!isBookingOwnedBy(booking, actor)) return [];
  return (TRANSITIONS[actor.role]?.[booking.status] ?? []).filter(
    next => getTransitionError(booking, next, actor, now) === null
  );
}

/** El propietario solo puede borrar sus reservas ya cerradas sin servicio. */
export const canDelete = (booking, actor) =>
  actor?.role === ROLES.OWNER &&
  isBookingOwnedBy(booking, actor) &&
  INACTIVE_STATUSES.includes(booking.status);
