import { Card } from '../../../components/ui/Card';
import { EmptyState } from '../../../components/ui/EmptyState';
import { BookingCard } from './BookingCard';

/**
 * Historial y gestión de las reservas del propietario.
 */
export function BookingList({
  bookings,
  actor,
  isBusy,
  onCancel,
  onNewBooking,
}) {
  return (
    <Card className="p-6 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-xl font-extrabold text-slate-900">
            Historial y Gestión de Mis Reservas
          </h3>
          <p className="text-xs text-slate-500">
            Consulta el estado de tus solicitudes o cancela con al menos 24
            horas de anticipación.
          </p>
        </div>
        <button
          type="button"
          onClick={onNewBooking}
          className="px-4 py-2.5 rounded-xl border border-brand-200 bg-brand-50 hover:border-brand-600 text-brand-700 text-xs font-bold transition-colors cursor-pointer"
        >
          + Nueva Reserva
        </button>
      </div>

      {bookings.length === 0 ? (
        <EmptyState
          icon="📅"
          title="Aún no tienes reservas"
          description="Agenda tu primera cita para tu mascota."
        />
      ) : (
        bookings.map(booking => (
          <BookingCard
            key={booking.id}
            booking={booking}
            actor={actor}
            isBusy={isBusy}
            onCancel={onCancel}
          />
        ))
      )}
    </Card>
  );
}
