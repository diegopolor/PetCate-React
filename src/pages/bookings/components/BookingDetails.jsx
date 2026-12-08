import { ROLES } from '../../../utils/roles';
import { formatTime12h } from '../utils/bookingHelpers';

function DetailRow({ label, children }) {
  return (
    <div>
      <dt className="text-[11px] font-bold uppercase text-slate-400">
        {label}
      </dt>
      <dd className="text-xs text-slate-700 mt-0.5">{children || '—'}</dd>
    </div>
  );
}

/**
 * Detalle ampliado de una reserva. Según el rol muestra los datos del
 * proveedor (propietario) o del propietario (proveedor).
 */
export function BookingDetails({ booking, role }) {
  const { pet, provider, owner } = booking;

  return (
    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 border border-slate-200 rounded-2xl p-4 mt-3">
      <DetailRow label="Fecha y hora">
        {booking.date} · {formatTime12h(booking.time)}
      </DetailRow>
      <DetailRow label="Registrada el">
        {new Date(booking.createdAt).toLocaleDateString('es-CO')}
      </DetailRow>
      {role === ROLES.PROVIDER ? (
        <DetailRow label="Propietario">
          {owner
            ? [owner.name, owner.phone, owner.location]
                .filter(Boolean)
                .join(' · ')
            : null}
        </DetailRow>
      ) : (
        <DetailRow label="Proveedor">
          {provider ? `${provider.name} · ${provider.address}` : null}
        </DetailRow>
      )}
      <DetailRow label="Mascota">{pet?.breed}</DetailRow>
      <DetailRow label="Ficha de la mascota">{pet?.notes}</DetailRow>
      <DetailRow label="Nota de la cita">{booking.note}</DetailRow>
    </dl>
  );
}
