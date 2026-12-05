/**
 * Encabezado de módulo reutilizable compartido entre las páginas de la plataforma.
 */
export function ModuleHeader({
  tag,
  title,
  description,
  hint,
  action,
  padded = false,
}) {
  return (
    <div
      className={`mb-5 flex flex-wrap items-center justify-between gap-2 bg-white rounded-2xl border border-slate-200 shadow-sm ${
        padded ? 'p-5' : 'px-4 py-3.5 sm:px-5 sm:py-4'
      }`}
    >
      <div>
        {tag ? (
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 block">
            {tag}
          </span>
        ) : null}
        <h2 className="text-lg font-extrabold text-slate-900 mt-0.5">
          {title}
        </h2>
        {description ? (
          <p className="text-xs text-slate-500 mt-0.5">{description}</p>
        ) : null}
      </div>

      {hint ? (
        <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-medium">
          {hint}
        </span>
      ) : null}

      {action ? <div>{action}</div> : null}
    </div>
  );
}
