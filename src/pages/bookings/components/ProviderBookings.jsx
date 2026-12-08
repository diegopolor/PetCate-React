import { Alert } from '../../../components/ui/Alert';
import { Card } from '../../../components/ui/Card';
import { ProviderKpis } from './ProviderKpis';
import { ProviderRequestsTable } from './ProviderRequestsTable';
import { ScheduleManager } from './ScheduleManager';

/**
 * Vista del proveedor: indicadores, solicitudes recibidas y disponibilidad.
 */
export function ProviderBookings({
  actor,
  bookings,
  isSubmitting,
  onChangeStatus,
}) {
  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      {actor.providerId == null ? (
        <Alert variant="error">
          Tu cuenta aún no tiene un perfil de proveedor asociado, por lo que no
          hay solicitudes para mostrar.
        </Alert>
      ) : null}
      <ProviderKpis bookings={bookings} />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-8 p-6">
          <h3 className="text-lg font-extrabold text-slate-900 mb-1">
            Solicitudes de Reserva Recibidas
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            Como proveedor puedes consultar la ficha de cada mascota antes de
            aprobar o reprogramar la cita.
          </p>
          <ProviderRequestsTable
            bookings={bookings}
            actor={actor}
            isBusy={isSubmitting}
            onChangeStatus={onChangeStatus}
          />
        </Card>
        <Card className="lg:col-span-4 p-6 h-fit">
          <h3 className="text-lg font-extrabold text-slate-900 mb-1">
            Disponibilidad y Horarios
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            Activa o bloquea franjas horarias para organizar la disponibilidad
            de tu negocio.
          </p>
          <ScheduleManager />
        </Card>
      </div>
    </div>
  );
}
