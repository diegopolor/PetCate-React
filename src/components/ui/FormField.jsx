/**
 * Contenedor de campo de formulario: etiqueta, control y mensaje de error.
 */
export function FormField({
  id,
  label,
  error,
  className = '',
  labelAside,
  children,
}) {
  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-1.5">
        <label
          htmlFor={id}
          className="block text-xs font-bold text-slate-700 uppercase tracking-wider"
        >
          {label}
        </label>
        {labelAside}
      </div>
      {children}
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-[11px] font-semibold text-rose-600 mt-1"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
