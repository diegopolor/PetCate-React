/**
 * Encabezado del módulo con selector de vistas. Las pestañas disponibles las
 * decide la página según el rol: `tabs` = [{ id, label }].
 */
export function BookingHeader({ tabs, activeTab, onTabChange }) {
  return (
    <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600 block">
          Servicios y Citas
        </span>
        <h2 className="text-lg font-extrabold text-slate-900 mt-0.5">
          Reservas y Panel de Control
        </h2>
      </div>
      <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl">
        {tabs.map(tab => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={activeTab === tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border-0 cursor-pointer transition-all ${
              activeTab === tab.id
                ? 'bg-brand-600 text-white'
                : 'bg-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}
