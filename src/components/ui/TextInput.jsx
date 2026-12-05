const BASE_CLASSES =
  'w-full px-4 py-3 rounded-2xl border bg-white text-sm text-slate-900 outline-none transition focus:border-brand-600 focus:ring-4 focus:ring-brand-500/15';

const getControlClasses = (hasError, className = '') =>
  `${BASE_CLASSES} ${hasError ? 'border-rose-400' : 'border-slate-300'} ${className}`.trim();

/**
 * Input de texto reutilizable con estado de error accesible.
 */
export function TextInput({ id, hasError = false, className = '', ...props }) {
  return (
    <input
      id={id}
      aria-invalid={hasError}
      aria-describedby={hasError ? `${id}-error` : undefined}
      className={getControlClasses(hasError, className)}
      {...props}
    />
  );
}

/**
 * Select con la misma apariencia que TextInput.
 */
export function SelectInput({
  id,
  hasError = false,
  className = '',
  children,
  ...props
}) {
  return (
    <select
      id={id}
      aria-invalid={hasError}
      aria-describedby={hasError ? `${id}-error` : undefined}
      className={getControlClasses(hasError, className)}
      {...props}
    >
      {children}
    </select>
  );
}
