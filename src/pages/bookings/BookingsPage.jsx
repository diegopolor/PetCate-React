import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Alert } from '../../components/ui/Alert';
import { useAuth } from '../../context/useAuth';
import { ROLES } from '../../utils/roles';
import { BookingHeader } from './components/BookingHeader';
import { OwnerBookings } from './components/OwnerBookings';
import { ProviderBookings } from './components/ProviderBookings';
import { useBookings } from './hooks/useBookings';
import {
  OWNER_VIEWS,
  SUCCESS_MESSAGES,
  getErrorMessage,
} from './utils/bookingHelpers';

const PROVIDER_VIEW = 'provider';

const TABS_BY_ROLE = {
  [ROLES.OWNER]: [
    { id: OWNER_VIEWS.NEW, label: '1. Agendar Cita' },
    { id: OWNER_VIEWS.MINE, label: '2. Mis Reservas' },
  ],
  [ROLES.PROVIDER]: [{ id: PROVIDER_VIEW, label: 'Panel del Proveedor' }],
};

/**
 * Página /bookings: compone la vista según el rol del usuario autenticado.
 * La lógica vive en useBookings y el acceso a datos en bookingService.
 */
export function BookingsPage() {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const bookingsApi = useBookings();
  const tabs = TABS_BY_ROLE[user.role] ?? [];
  const requestedTab = searchParams.get('sub');
  const [activeTab, setActiveTab] = useState(
    tabs.some(tab => tab.id === requestedTab) ? requestedTab : tabs[0]?.id
  );
  const { actor, notice } = bookingsApi;

  const renderContent = () => {
    if (bookingsApi.isLoading) {
      return (
        <p role="status" className="text-sm text-slate-500">
          Cargando reservas…
        </p>
      );
    }
    if (bookingsApi.error) {
      return (
        <Alert variant="error">
          {getErrorMessage(bookingsApi.error)}{' '}
          <button
            type="button"
            onClick={bookingsApi.reload}
            className="underline font-bold bg-transparent border-0 cursor-pointer"
          >
            Reintentar
          </button>
        </Alert>
      );
    }
    if (actor.role === ROLES.PROVIDER) {
      return (
        <ProviderBookings
          actor={actor}
          bookings={bookingsApi.bookings}
          isSubmitting={bookingsApi.isSubmitting}
          onChangeStatus={bookingsApi.changeStatus}
        />
      );
    }
    return (
      <OwnerBookings
        view={activeTab}
        actor={actor}
        bookings={bookingsApi.bookings}
        isSubmitting={bookingsApi.isSubmitting}
        initialProviderId={searchParams.get('provider')}
        initialPetId={searchParams.get('pet')}
        onCreate={bookingsApi.createBooking}
        onCancel={bookingsApi.cancelBooking}
        onViewChange={setActiveTab}
      />
    );
  };

  return (
    <section className="animate-fade-in flex flex-col gap-6">
      <BookingHeader
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
      {notice ? (
        <div onClick={bookingsApi.dismissNotice}>
          <Alert variant={notice.type} className="mb-0 cursor-pointer">
            {notice.type === 'success'
              ? SUCCESS_MESSAGES[notice.key]
              : getErrorMessage(notice.error)}
          </Alert>
        </div>
      ) : null}
      {renderContent()}
    </section>
  );
}
