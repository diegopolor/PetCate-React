const VARIANT_CLASSES = {
  error: 'bg-rose-50 text-rose-700 border-rose-200',
  success: 'bg-emerald-50 text-emerald-800 border-emerald-200',
};

/**
 * Mensaje de retroalimentación (error o éxito) para formularios.
 */
export function Alert({ variant = 'error', className = '', children }) {
  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={`px-4 py-3.5 rounded-2xl border text-xs font-semibold mb-4 animate-fade-in ${VARIANT_CLASSES[variant]} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
