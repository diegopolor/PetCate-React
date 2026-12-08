import { Fragment, useState } from 'react';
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

const COLUMNS = [
  ['code', 'Código / Fecha'],
  ['pet', 'Mascota y Ficha Previa'],
  ['service', 'Servicio'],
  ['status', 'Estado'],
  ['action', 'Acción Proveedor'],
];

const ACTION_LABELS = {
  [BOOKING_STATUS.CONFIRMED]: '✔ Confirmar turno',
  [BOOKING_STATUS.COMPLETED]: 'Marcar completada',
};

const ACTION_STYLES = {
  [BOOKING_STATUS.CONFIRMED]: 'bg-brand-600 hover:bg-brand-700',
  [BOOKING_STATUS.COMPLETED]: 'bg-slate-800 hover:bg-slate-900',
};

function ProviderActions({ booking, actor, isBusy, onChangeStatus }) {
  const transitions = getAvailableTransitions(booking, actor);

  if (transitions.length === 0) {
    return <span className="text-slate-400">Gestionado</span>;
  }
  return (
    <div className="flex flex-wrap justify-end gap-2">
      {transitions.map(next =>
        next === BOOKING_STATUS.REJECTED ? (
          <ConfirmButton
            key={next}
            label="Rechazar"
            confirmLabel="Sí, rechazar"
            disabled={isBusy}
            onConfirm={() => onChangeStatus(booking.id, next)}
            className="px-3 py-1.5 rounded-md border border-rose-200 text-rose-600 hover:bg-rose-50 bg-transparent font-bold text-xs"
          />
        ) : (
          <button
            key={next}
            type="button"
            disabled={isBusy}
            onClick={() => onChangeStatus(booking.id, next)}
            className={`px-3 py-1.5 rounded-md text-white font-bold text-xs border-0 cursor-pointer transition-colors disabled:opacity-60 ${ACTION_STYLES[next]}`}
          >
            {ACTION_LABELS[next]}
          </button>
        )
      )}
    </div>
  );
}

/**
 * Tabla de solicitudes recibidas por el proveedor.
 */
export function ProviderRequestsTable({
  bookings,
  actor,
  isBusy,
  onChangeStatus,
}) {
  const [expandedId, setExpandedId] = useState(null);
  const toggle = id => setExpandedId(prev => (prev === id ? null : id));
  const cell = 'px-2 py-3.5 border-b border-slate-100';

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="text-[11px] uppercase text-slate-400 font-bold">
            {COLUMNS.map(([key, label]) => (
              <th
                key={key}
                className={`px-2 py-3 border-b border-slate-200 ${key === 'action' ? 'text-right' : ''}`}
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-xs">
          {bookings.length === 0 ? (
            <tr>
              <td colSpan={5} className="px-2 py-6 text-center text-slate-500">
                Aún no has recibido solicitudes de reserva.
              </td>
            </tr>
          ) : null}
          {bookings.map(booking => (
            <Fragment key={booking.id}>
              <tr>
                <td className={cell}>
                  <div className="font-extrabold text-slate-900">
                    {formatBookingCode(booking.id)}
                  </div>
                  <div className="text-slate-500">
                    {booking.date} · {formatTime12h(booking.time)}
                  </div>
                </td>
                <td className={cell}>
                  <div className="font-bold text-slate-800">
                    {formatPet(booking.pet)}
                  </div>
                  <div className="text-slate-500">
                    👤 {booking.owner?.name ?? '—'}
                  </div>
                  {booking.note ? (
                    <div className="text-[11px] text-amber-700">
                      📋 Nota: {booking.note}
                    </div>
                  ) : null}
                  <button
                    type="button"
                    aria-expanded={expandedId === booking.id}
                    onClick={() => toggle(booking.id)}
                    className="text-[11px] font-bold text-brand-600 hover:text-brand-700 underline bg-transparent border-0 p-0 cursor-pointer"
                  >
                    {expandedId === booking.id
                      ? 'Ocultar detalle'
                      : 'Ver detalle'}
                  </button>
                </td>
                <td className={cell}>
                  <div className="font-semibold text-slate-800">
                    {booking.service?.name ?? '—'}
                  </div>
                  <div className="font-bold text-brand-700">
                    {booking.service ? formatCOP(booking.service.price) : '—'}
                  </div>
                </td>
                <td className={cell}>
                  <BookingStatus status={booking.status} />
                </td>
                <td className={`${cell} text-right`}>
                  <ProviderActions
                    booking={booking}
                    actor={actor}
                    isBusy={isBusy}
                    onChangeStatus={onChangeStatus}
                  />
                </td>
              </tr>
              {expandedId === booking.id ? (
                <tr>
                  <td colSpan={5} className="pb-3">
                    <BookingDetails booking={booking} role={ROLES.PROVIDER} />
                  </td>
                </tr>
              ) : null}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}
