import { Link } from 'react-router-dom';
import { ModuleHeader } from '../../components/common/ModuleHeader';
import { Card } from '../../components/ui/Card';

/**
 * Vista base reservada para el módulo de registro de usuarios (asignado al equipo).
 */
export function RegisterPage() {
  return (
    <section className="animate-fade-in">
      <ModuleHeader
        tag="Registro de Usuarios"
        title="Crear Cuenta en PetCare"
        hint="Módulo reservado para el responsable de Autenticación"
      />
      <Card className="p-8 text-center">
        <p className="text-sm text-slate-600 mb-4">
          Este módulo será implementado por el integrante asignado a Registro y
          Autenticación.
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
