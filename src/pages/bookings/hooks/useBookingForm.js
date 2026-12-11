import { useCallback, useEffect, useMemo, useState } from 'react';
import { bookingService } from '../services/bookingService';
import {
  TIME_SLOTS,
  getTomorrow,
  validateBookingInput,
} from '../utils/bookingHelpers';

/**
 * Estado del asistente de nueva reserva: catálogo (proveedores y mascotas del
 * propietario), selección actual, franjas ocupadas y validación.
 */
export function useBookingForm({
  actor,
  initialProviderId,
  initialPetId,
  onSubmit,
  service = bookingService,
}) {
  const [providers, setProviders] = useState([]);
  const [pets, setPets] = useState([]);
  const [isCatalogLoading, setIsCatalogLoading] = useState(true);
  const [catalogError, setCatalogError] = useState(null);
  const [values, setValues] = useState({
    providerId: '',
    serviceId: '',
    date: getTomorrow(),
    time: TIME_SLOTS[1],
    petId: '',
    note: '',
  });
  const [bookedSlots, setBookedSlots] = useState([]);
  const [fieldErrors, setFieldErrors] = useState({});
  const [slotsVersion, setSlotsVersion] = useState(0);

  useEffect(() => {
    let isActive = true;
    Promise.all([service.getProviders(), service.getOwnerPets(actor)])
      .then(([providerList, petList]) => {
        if (!isActive) return;
        const initial =
          providerList.find(p => String(p.id) === String(initialProviderId)) ??
          providerList[0];
        const initialPet =
          petList.find(item => String(item.id) === String(initialPetId)) ??
          petList[0];
        setProviders(providerList);
        setPets(petList);
        setValues(prev => ({
          ...prev,
          providerId: initial?.id ?? '',
          serviceId: initial?.services[0]?.id ?? '',
          petId: initialPet?.id ?? '',
        }));
      })
      .catch(err => isActive && setCatalogError(err))
      .finally(() => isActive && setIsCatalogLoading(false));
    return () => {
      isActive = false;
    };
  }, [actor, service, initialProviderId, initialPetId]);

  useEffect(() => {
    if (!values.providerId || !values.date) return undefined;
    let isActive = true;
    service
      .getBookedSlots(values.providerId, values.date)
      .then(slots => isActive && setBookedSlots(slots))
      .catch(() => isActive && setBookedSlots([]));
    return () => {
      isActive = false;
    };
  }, [service, values.providerId, values.date, slotsVersion]);

  const provider = useMemo(
    () =>
      providers.find(item => String(item.id) === String(values.providerId)) ??
      null,
    [providers, values.providerId]
  );
  const selectedService =
    provider?.services.find(item => item.id === values.serviceId) ?? null;
  const pet =
    pets.find(item => String(item.id) === String(values.petId)) ?? null;

  const setField = useCallback((field, value) => {
    setValues(prev => ({ ...prev, [field]: value }));
    setFieldErrors(prev => ({ ...prev, [field]: undefined }));
  }, []);

  const selectProvider = useCallback(
    providerId => {
      const next = providers.find(
        item => String(item.id) === String(providerId)
      );
      setValues(prev => ({
        ...prev,
        providerId,
        serviceId: next?.services[0]?.id ?? '',
      }));
    },
    [providers]
  );

  const submit = useCallback(async () => {
    const errors = validateBookingInput(values);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return null;
    const created = await onSubmit(values);
    if (created) {
      setField('note', '');
      setSlotsVersion(version => version + 1);
    }
    return created;
  }, [values, onSubmit, setField]);

  return {
    providers,
    pets,
    values,
    provider,
    service: selectedService,
    pet,
    bookedSlots,
    fieldErrors,
    isCatalogLoading,
    catalogError,
    setField,
    selectProvider,
    submit,
  };
}
