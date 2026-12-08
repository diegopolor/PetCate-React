import { useState } from 'react';
import { formatCOP } from '../../../utils/formatters';
import { ROLES } from '../../../utils/roles';
import {
  formatBookingCode,
  formatPet,
  formatTime12h,
} from '../utils/bookingHelpers';
import { BOOKING_STATUS, getAvailableTransitions } from '../utils/bookingRules';
import { BookingDetails } from './BookingDetails';
import { BookingStatus } from './BookingStatus';
import { ConfirmButton } from './ConfirmButton';

/**
 * Tarjeta de una reserva del propietario, con detalle y cancelación.
 */
export function BookingCard({ booking, actor, isBusy, onCancel }) {
  const [showDetails, setShowDetails] = useState(false);
  const canCancel = getAvailableTransitions(booking, actor).includes(
    BOOKING_STATUS.CANCELLED
  );

  return (
    <article className="p-5 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 transition-colors mb-3">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold text-brand-700">
              {formatBookingCode(booking.id)}
            </span>
            <BookingStatus status={booking.status} />
            <span className="text-xs text-slate-500">
              📅 {booking.date} a las {formatTime12h(booking.time)}
            </span>
          </div>
          <h4 className="text-base font-extrabold text-slate-900">
            {booking.service?.name ?? 'Servicio no disponible'}
            {booking.service ? (
              <span className="text-brand-700">
                {' — '}
                {formatCOP(booking.service.price)}
              </span>
            ) : null}
          </h4>
          <p className="text-xs text-slate-600">
            Proveedor: <strong>{booking.provider?.name ?? '—'}</strong> ·
            Mascota: <strong>{formatPet(booking.pet)}</strong>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-expanded={showDetails}
            onClick={() => setShowDetails(prev => !prev)}
            className="text-xs font-bold text-brand-600 hover:text-brand-700 underline bg-transparent border-0 cursor-pointer"
          >
            {showDetails ? 'Ocultar detalle' : 'Ver detalle'}
          </button>
          {canCancel ? (
            <ConfirmButton
              label="Cancelar reserva"
              confirmLabel="Sí, cancelar"
              disabled={isBusy}
              onConfirm={() => onCancel(booking.id)}
              className="px-3.5 py-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 bg-transparent text-xs font-bold transition-colors"
            />
          ) : (
            <span className="text-xs text-slate-400 italic">
              Sin acciones pendientes
            </span>
          )}
        </div>
      </div>
      {showDetails ? (
        <BookingDetails booking={booking} role={ROLES.OWNER} />
      ) : null}
    </article>
  );
}
