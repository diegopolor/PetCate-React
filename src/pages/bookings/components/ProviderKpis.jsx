import { formatCOP } from '../../../utils/formatters';
import { BOOKING_STATUS, INACTIVE_STATUSES } from '../utils/bookingRules';

function KpiCard({ border, label, value, note, noteClass }) {
  return (
    <div
      className={`bg-white p-5 rounded-3xl border border-slate-200 shadow-sm border-l-4 ${border}`}
    >
      <span className="text-[11px] font-bold uppercase text-slate-400">
        {label}
      </span>
      <div className="text-2xl font-extrabold text-slate-900 mt-1">{value}</div>
      <span className={`text-xs ${noteClass}`}>{note}</span>
    </div>
  );
}

/**
 * Indicadores operativos calculados con las reservas del proveedor.
 */
export function ProviderKpis({ bookings }) {
  const pending = bookings.filter(b => b.status === BOOKING_STATUS.PENDING);
  const revenue = bookings
    .filter(b => !INACTIVE_STATUSES.includes(b.status))
    .reduce((total, b) => total + (b.service?.price ?? 0), 0);
  const provider = bookings.find(b => b.provider)?.provider;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <KpiCard
        border="border-l-brand-600"
        label="Solicitudes Totales"
        value={`${bookings.length} Reservas`}
        note="Sincronizadas con el servidor"
        noteClass="text-emerald-600 font-semibold"
      />
      <KpiCard
        border="border-l-amber-500"
        label="Por Confirmar / Atender"
        value={`${pending.length} Pendiente(s)`}
        note="Requiere revisión del proveedor"
        noteClass="text-amber-600 font-semibold"
      />
      <KpiCard
        border="border-l-coral-500"
        label="Ingresos Estimados"
        value={formatCOP(revenue)}
        note="Según reservas activas"
        noteClass="text-slate-500"
      />
      <KpiCard
        border="border-l-emerald-500"
        label="Calificación Promedio"
        value={provider ? `★ ${provider.rating} / 5.0` : '—'}
        note={provider ? `${provider.reviewsCount} opiniones verificadas` : ''}
        noteClass="text-emerald-600 font-semibold"
      />
    </div>
  );
}
