const BADGE_VARIANTS = {
  brand:
    'bg-brand-50 text-brand-700 border border-brand-200 px-3 py-1 rounded-full text-xs font-bold',
  brandTag:
    'bg-brand-50 text-brand-700 border border-brand-200 px-2 py-0.5 rounded-full text-[11px] font-bold',
  amber:
    'bg-amber-50 text-amber-600 px-2.5 py-1 rounded-full text-xs font-extrabold',
  emerald:
    'bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full text-xs font-bold',
  emeraldSoft:
    'bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full text-[11px] font-bold',
  slate:
    'bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-medium',
};

/**
 * Etiqueta visual reutilizable para categorías, estados y calificaciones.
 */
export function Badge({ variant = 'brand', className = '', children }) {
  const style = BADGE_VARIANTS[variant] || BADGE_VARIANTS.brand;
  return (
    <span className={`inline-flex items-center ${style} ${className}`.trim()}>
      {children}
    </span>
  );
}
