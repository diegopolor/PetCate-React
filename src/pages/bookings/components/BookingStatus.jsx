import { STATUS_LABELS } from '../utils/bookingHelpers';
import { BOOKING_STATUS } from '../utils/bookingRules';

const STATUS_STYLES = {
  [BOOKING_STATUS.PENDING]: 'bg-amber-100 text-amber-800 border-amber-200',
  [BOOKING_STATUS.CONFIRMED]:
    'bg-emerald-100 text-emerald-800 border-emerald-200',
  [BOOKING_STATUS.COMPLETED]: 'bg-slate-100 text-slate-700 border-slate-300',
  [BOOKING_STATUS.CANCELLED]: 'bg-rose-100 text-rose-800 border-rose-200',
  [BOOKING_STATUS.REJECTED]: 'bg-rose-100 text-rose-800 border-rose-200',
};

/**
 * Etiqueta visual del estado de una reserva.
 */
export function BookingStatus({ status }) {
  const style = STATUS_STYLES[status] ?? STATUS_STYLES[BOOKING_STATUS.PENDING];

  return (
    <span
      className={`inline-block px-2.5 py-1 rounded-full font-bold text-[11px] border ${style}`}
    >
      {STATUS_LABELS[status] ?? status}
    </span>
  );
}
