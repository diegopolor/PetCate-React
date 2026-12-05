import { Badge } from '../../../components/ui/Badge';
import { Card } from '../../../components/ui/Card';

/**
 * Tarjeta con los datos de la cuenta del propietario.
 */
export function OwnerProfileCard({ profile }) {
  const infoRows = [
    { label: 'Correo:', value: profile.email, highlight: false },
    { label: 'Teléfono / WhatsApp:', value: profile.phone, highlight: false },
    {
      label: 'Ubicación predeterminada:',
      value: profile.location,
      highlight: false,
    },
    {
      label: 'Notificaciones por email:',
      value: profile.notifications,
      highlight: true,
    },
  ];

  return (
    <Card className="p-6 h-fit">
      <div className="flex items-center gap-3.5 mb-5">
        <div className="w-14 h-14 rounded-2xl bg-brand-100 text-brand-800 font-extrabold text-xl flex items-center justify-center border border-brand-300 shrink-0">
          {profile.initials}
        </div>
        <div>
          {profile.verified ? (
            <Badge variant="emeraldSoft">Cuenta Verificada</Badge>
          ) : null}
          <h3 className="text-lg font-extrabold text-slate-900 mt-0.5">
            {profile.name}
          </h3>
          <p className="text-xs text-slate-500">{profile.subtitle}</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 text-xs border-t border-slate-100 pt-4">
        {infoRows.map(row => (
          <div key={row.label} className="flex justify-between gap-2">
            <span className="text-slate-500">{row.label}</span>
            <span
              className={`font-semibold text-right ${
                row.highlight ? 'text-emerald-600' : 'text-slate-800'
              }`}
            >
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}
