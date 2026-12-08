import { formatCOP } from '../../../utils/formatters';
import { formatPet, formatTime12h } from '../utils/bookingHelpers';

function SummaryRow({ label, children, highlight = false }) {
  return (
    <div className="flex justify-between gap-3">
      <span className="text-slate-500">{label}</span>
      <span
        className={`font-bold ${highlight ? 'text-brand-700' : 'text-slate-900 text-right'}`}
      >
        {children}
      </span>
    </div>
  );
}

/**
 * Resumen en vivo de la reserva en construcción.
 */
export function BookingSummary({
  provider,
  service,
  pet,
  values,
  isSubmitting,
  onConfirm,
}) {
  return (
    <div className="h-full bg-gradient-to-b from-brand-50 to-white rounded-3xl border-2 border-brand-200 p-8 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-extrabold uppercase tracking-wider text-brand-700">
            Resumen de tu reserva
          </span>
          <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
            Cupo Disponible
          </span>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-brand-100 flex flex-col gap-3 text-sm shadow-sm">
          <SummaryRow label="Proveedor:">{provider?.name ?? '—'}</SummaryRow>
          <SummaryRow label="Servicio:">{service?.name ?? '—'}</SummaryRow>
          <SummaryRow label="Fecha y Hora:" highlight>
            {values.date} · {formatTime12h(values.time)}
          </SummaryRow>
          <SummaryRow label="Mascota asociada:">{formatPet(pet)}</SummaryRow>
          <div className="pt-2 border-t border-slate-100">
            <span className="text-xs text-slate-400 block">
              Nota adjunta para el proveedor:
            </span>
            <span className="text-xs text-slate-700 italic">
              &quot;{values.note.trim() || 'Sin observaciones adicionales'}
              &quot;
            </span>
          </div>
          <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
            <span className="font-bold text-slate-700">
              Valor estimado del servicio:
            </span>
            <span className="text-xl font-extrabold text-brand-700">
              {service ? formatCOP(service.price) : '—'}
            </span>
          </div>
        </div>
      </div>
      <div className="mt-6">
        <button
          type="button"
          onClick={onConfirm}
          disabled={isSubmitting || !service || !pet}
          className="w-full p-4 rounded-2xl bg-coral-500 hover:bg-coral-600 text-white font-bold text-sm shadow-lg shadow-coral-500/25 transition-colors cursor-pointer border-0 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting
            ? 'Registrando reserva…'
            : '✔ Confirmar y Registrar Reserva'}
        </button>
        <p className="text-[11px] text-center text-slate-500 mt-2">
          Recibirás confirmación inmediata y podrás gestionarla en &quot;Mis
          Reservas&quot;.
        </p>
      </div>
    </div>
  );
}
