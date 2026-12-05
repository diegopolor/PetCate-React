import { QUICK_CATEGORIES } from '../../../utils/constants';

/**
 * Barra de accesos rápidos por categoría y contador de resultados.
 */
export function QuickCategoryBar({
  selectedCategory,
  onSelectCategory,
  totalCount,
  resultsCount,
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 overflow-x-auto pb-1 w-full">
      <div className="flex items-center gap-2 flex-nowrap overflow-x-auto pb-1 sm:pb-0">
        {QUICK_CATEGORIES.map(category => {
          const isActive = selectedCategory === category.value;
          const label = category.showCount
            ? `${category.label} (${totalCount})`
            : category.label;

          return (
            <button
              key={category.value}
              type="button"
              onClick={() => onSelectCategory(category.value)}
              className={`px-3.5 py-2 rounded-xl border text-xs font-bold shadow-sm cursor-pointer whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-brand-50 border-brand-500 text-brand-700'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-brand-500'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <span className="text-xs font-bold text-slate-500 whitespace-nowrap">
        Mostrando {resultsCount} proveedor(es) verificado(s)
      </span>
    </div>
  );
}
