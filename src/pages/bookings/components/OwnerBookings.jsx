import { OWNER_VIEWS } from '../utils/bookingHelpers';
import { BookingForm } from './BookingForm';
import { BookingList } from './BookingList';

/**
 * Vista del propietario: agendar una cita o gestionar sus reservas.
 */
export function OwnerBookings({
  view,
  actor,
  bookings,
  isSubmitting,
  initialProviderId,
  initialPetId,
  onCreate,
  onCancel,
  onViewChange,
}) {
  if (view === OWNER_VIEWS.MINE) {
    return (
      <BookingList
        bookings={bookings}
        actor={actor}
        isBusy={isSubmitting}
        onCancel={onCancel}
        onNewBooking={() => onViewChange(OWNER_VIEWS.NEW)}
      />
    );
  }

  return (
    <BookingForm
      actor={actor}
      initialProviderId={initialProviderId}
      initialPetId={initialPetId}
      isSubmitting={isSubmitting}
      onSubmit={onCreate}
      onCreated={() => onViewChange(OWNER_VIEWS.MINE)}
    />
  );
}
