import { useCallback, useEffect, useRef, useState } from 'react';
import { useAuth } from '../../../context/useAuth';
import { bookingService } from '../services/bookingService';
import { BOOKING_STATUS } from '../utils/bookingRules';

/**
 * Coordina las reservas del usuario autenticado: carga, creación, cambios de
 * estado y cancelación. La identidad sale de AuthContext (nunca de la URL o
 * de formularios); el servicio se inyecta para poder sustituirlo en pruebas.
 */
export function useBookings(service = bookingService) {
  const { user } = useAuth();
  const [actor, setActor] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState(null);
  const actorRef = useRef(null);

  const fetchBookings = useCallback(
    async currentActor =>
      service.withRelations(await service.getAll(currentActor), currentActor),
    [service]
  );

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const currentActor = await service.resolveActor(user);
      actorRef.current = currentActor;
      setBookings(await fetchBookings(currentActor));
      setActor(currentActor);
    } catch (err) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
  }, [service, user, fetchBookings]);

  useEffect(() => {
    let isActive = true;
    Promise.resolve().then(() => isActive && load());
    return () => {
      isActive = false;
    };
  }, [load]);

  const runOperation = useCallback(
    async (operation, successKey) => {
      setIsSubmitting(true);
      setNotice(null);
      try {
        const result = await operation(actorRef.current);
        setNotice({ type: 'success', key: successKey });
        setBookings(await fetchBookings(actorRef.current));
        return result;
      } catch (err) {
        setNotice({ type: 'error', error: err });
        return null;
      } finally {
        setIsSubmitting(false);
      }
    },
    [fetchBookings]
  );

  const createBooking = useCallback(
    input => runOperation(current => service.create(current, input), 'created'),
    [runOperation, service]
  );

  const changeStatus = useCallback(
    (id, nextStatus) =>
      runOperation(
        current => service.updateStatus(id, nextStatus, current),
        nextStatus
      ),
    [runOperation, service]
  );

  const cancelBooking = useCallback(
    id => changeStatus(id, BOOKING_STATUS.CANCELLED),
    [changeStatus]
  );

  const dismissNotice = useCallback(() => setNotice(null), []);

  return {
    actor,
    bookings,
    isLoading,
    isSubmitting,
    error,
    notice,
    reload: load,
    createBooking,
    changeStatus,
    cancelBooking,
    dismissNotice,
  };
}
