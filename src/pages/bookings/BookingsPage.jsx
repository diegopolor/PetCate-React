import { Link } from 'react-router-dom';
import { ModuleHeader } from '../../components/common/ModuleHeader';
import { Card } from '../../components/ui/Card';

/**
 * Vista base reservada para el módulo de reservas (asignado al equipo).
 */
export function BookingsPage() {
  return (
    <section className="animate-fade-in">
      <ModuleHeader
        tag="Servicios y Citas"
        title="Reservas y Panel de Control"
        hint="Módulo reservado para el responsable de Reservas"
      />
      <Card className="p-8 text-center">
        <p className="text-sm text-slate-600 mb-4">
          Este módulo será implementado por el integrante asignado a Gestión de
          Reservas.
        </p>
        <Link
          to="/"
          className="text-xs font-bold text-brand-600 hover:text-brand-700 underline"
        >
          ← Volver a Explorar Servicios
        </Link>
      </Card>
    </section>
  );
}
