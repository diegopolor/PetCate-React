import { Link } from 'react-router-dom';
import { Alert } from '../../../components/ui/Alert';
import { formatCOP } from '../../../utils/formatters';
import { useBookingForm } from '../hooks/useBookingForm';
import {
  MAX_NOTE_LENGTH,
  TIME_SLOTS,
  VALIDATION_MESSAGES,
  formatTime12h,
  toDateInputValue,
} from '../utils/bookingHelpers';
import { BookingSummary } from './BookingSummary';

const FIELD_CLASS =
  'w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-800 focus:outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100';

function Field({ id, label, error, children }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs font-bold text-slate-700 mb-1.5"
      >
        {label}
      </label>
      {children}
      {error ? (
        <p
          role="alert"
          className="text-[11px] font-semibold text-rose-600 mt-1"
        >
          {VALIDATION_MESSAGES[error]}
        </p>
      ) : null}
    </div>
  );
}

function TimeSlotButton({ slot, isBusy, isActive, onSelect }) {
  const label = formatTime12h(slot);
  const style = isBusy
    ? 'border border-slate-200 bg-slate-100 text-slate-400 font-semibold line-through cursor-not-allowed'
    : isActive
      ? 'border-2 border-brand-600 bg-brand-50 text-brand-700 font-bold cursor-pointer'
      : 'border border-slate-300 bg-white font-bold hover:border-brand-600 cursor-pointer';

  return (
    <button
      type="button"
      disabled={isBusy}
      aria-pressed={isActive}
      onClick={() => onSelect(slot)}
      className={`px-4 py-2.5 rounded-xl text-xs transition-all ${style}`}
    >
      {isBusy ? `${label} (Ocupado)` : isActive ? `${label} ✓` : label}
    </button>
  );
}

/**
 * Asistente de nueva reserva (formulario + resumen). No realiza peticiones:
 * el catálogo lo gestiona useBookingForm y el guardado se delega en `onSubmit`.
 */
export function BookingForm({
  actor,
  initialProviderId,
  initialPetId,
  isSubmitting,
  onSubmit,
  onCreated,
}) {
  const form = useBookingForm({
    actor,
    initialProviderId,
    initialPetId,
    onSubmit,
  });
  const { values, provider, fieldErrors } = form;

  const handleConfirm = async () => {
    const created = await form.submit();
    if (created) onCreated?.(created);
  };

  if (form.isCatalogLoading) {
    return (
      <p className="text-sm text-slate-500" role="status">
        Cargando proveedores y mascotas…
      </p>
    );
  }
  if (form.catalogError) {
    return (
      <Alert variant="error">
        No se pudo cargar el catálogo. Revisa la conexión con el servidor.
      </Alert>
    );
  }
  if (form.pets.length === 0) {
    return (
      <Alert variant="error">
        Necesitas registrar al menos una mascota para agendar una cita.{' '}
        <Link to="/info" className="underline font-bold ml-1">
          Ir a Mis Mascotas
        </Link>
      </Alert>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in">
      <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm flex flex-col gap-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <span className="text-xs font-bold text-brand-600">
              Asistente guiado en 3 pasos
            </span>
            <h3 className="text-xl font-extrabold text-slate-900">
              Configura la reserva para tu mascota
            </h3>
          </div>
          <span className="text-2xl">📅</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field
            id="book-provider"
            label="1. Proveedor seleccionado"
            error={fieldErrors.providerId}
          >
            <select
              id="book-provider"
              className={FIELD_CLASS}
              value={values.providerId}
              onChange={event => form.selectProvider(event.target.value)}
            >
              {form.providers.map(item => (
                <option key={item.id} value={item.id}>
                  {item.name} ({item.location})
                </option>
              ))}
            </select>
          </Field>
          <Field
            id="book-service"
            label="2. Servicio específico"
            error={fieldErrors.serviceId}
          >
            <select
              id="book-service"
              className={FIELD_CLASS}
              value={values.serviceId}
              onChange={event => form.setField('serviceId', event.target.value)}
            >
              {provider?.services.map(item => (
                <option key={item.id} value={item.id}>
                  {item.name} — {formatCOP(item.price)}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <div>
          <Field
            id="book-date"
            label="3. Selecciona fecha y horario disponible"
            error={fieldErrors.date ?? fieldErrors.time}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <input
                id="book-date"
                type="date"
                min={toDateInputValue(new Date())}
                className={FIELD_CLASS}
                value={values.date}
                onChange={event => form.setField('date', event.target.value)}
              />
              <div className="flex items-center text-xs text-slate-500 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200">
                🟢 Los bloques activos tienen confirmación inmediata con el
                proveedor.
              </div>
            </div>
          </Field>
          <div className="flex flex-wrap gap-2.5">
            {TIME_SLOTS.map(slot => (
              <TimeSlotButton
                key={slot}
                slot={slot}
                isBusy={form.bookedSlots.includes(slot)}
                isActive={values.time === slot}
                onSelect={time => form.setField('time', time)}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field
            id="book-pet"
            label="4. Mascota que recibirá el servicio"
            error={fieldErrors.petId}
          >
            <select
              id="book-pet"
              className={FIELD_CLASS}
              value={values.petId}
              onChange={event => form.setField('petId', event.target.value)}
            >
              {form.pets.map(item => (
                <option key={item.id} value={item.id}>
                  {item.emoji} {item.name} — {item.size}
                </option>
              ))}
            </select>
          </Field>
          <Field
            id="book-note"
            label="5. Indicación especial para esta cita"
            error={fieldErrors.note}
          >
            <input
              id="book-note"
              type="text"
              maxLength={MAX_NOTE_LENGTH + 20}
              className={FIELD_CLASS}
              value={values.note}
              onChange={event => form.setField('note', event.target.value)}
            />
          </Field>
        </div>
      </div>

      <div className="lg:col-span-5">
        <BookingSummary
          provider={provider}
          service={form.service}
          pet={form.pet}
          values={values}
          isSubmitting={isSubmitting}
          onConfirm={handleConfirm}
        />
      </div>
    </div>
  );
}
