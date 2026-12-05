const VARIANT_CLASSES = {
  primaryBrand:
    'w-full px-5 py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-brand-600/25 flex items-center justify-center gap-2 transition-colors cursor-pointer border-0',
  primaryCoral:
    'px-7 py-3.5 bg-coral-500 hover:bg-coral-600 text-white font-bold text-sm rounded-xl shadow-lg shadow-coral-500/25 inline-flex items-center justify-center gap-2 transition-colors cursor-pointer border-0',
  secondaryDark:
    'w-full px-5 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-xl transition-colors cursor-pointer border-0',
  cardOutline:
    'px-4 py-2.5 rounded-xl border border-slate-300 hover:border-brand-600 bg-transparent text-xs font-bold text-slate-700 transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5',
  cardPrimary:
    'px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer border-0 inline-flex items-center justify-center gap-1.5',
  link: 'text-xs font-bold text-brand-600 hover:text-brand-700 underline bg-transparent border-0 cursor-pointer p-0 inline-flex items-center gap-1',
};

/**
 * Botón reutilizable extensible mediante variantes y clases adicionales (OCP/LSP).
 */
export function Button({
  variant = 'cardPrimary',
  type = 'button',
  className = '',
  children,
  ...props
}) {
  const variantStyle = VARIANT_CLASSES[variant] || VARIANT_CLASSES.cardPrimary;

  return (
    <button
      type={type}
      className={`${variantStyle} disabled:opacity-60 disabled:cursor-not-allowed ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
