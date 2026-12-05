import { Card } from './Card';

/**
 * Componente reutilizable para representar estados vacíos asistidos.
 */
export function EmptyState({ icon, title, description, action }) {
  return (
    <Card className="p-8 sm:p-10 text-center max-w-lg mx-auto my-6 animate-fade-in">
      {icon ? (
        <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center text-3xl mx-auto mb-4">
          {icon}
        </div>
      ) : null}
      <h3 className="text-xl font-extrabold text-slate-900">{title}</h3>
      {description ? (
        <p className="text-sm text-slate-500 mt-2 mb-6">{description}</p>
      ) : null}
      {action ? <div className="flex justify-center">{action}</div> : null}
    </Card>
  );
}
