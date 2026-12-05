import { Link } from 'react-router-dom';
import { Badge } from '../../../components/ui/Badge';
import { Card } from '../../../components/ui/Card';
import { formatPetId } from '../../../utils/formatters';

/**
 * Tarjeta individual con información y notas comportamentales de una mascota.
 */
export function PetCard({ pet }) {
  return (
    <Card className="p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="w-12 h-12 rounded-2xl bg-brand-50 border border-brand-200 flex items-center justify-center text-2xl">
            {pet.emoji}
          </div>
          <Badge variant="emerald">✔ {pet.status}</Badge>
        </div>

        <h4 className="text-xl font-extrabold text-slate-900">{pet.name}</h4>
        <p className="text-xs text-slate-500 font-medium mt-0.5">
          {pet.breed} · {pet.size}
        </p>

        <div className="mt-4 p-3.5 rounded-2xl bg-amber-100/70 border border-amber-200/80 text-xs text-slate-700">
          <strong className="text-amber-950 block mb-0.5">
            📋 Ficha visible para el proveedor:
          </strong>
          &ldquo;{pet.notes}&rdquo;
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
        <span className="text-[11px] text-slate-400 font-semibold">
          ID Mascota #{formatPetId(pet.id)}
        </span>
        <Link
          to="/bookings"
          className="text-xs font-bold text-brand-600 hover:text-brand-700 underline"
        >
          📅 Agendarle cita →
        </Link>
      </div>
    </Card>
  );
}
