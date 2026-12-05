import { useTranslation } from 'react-i18next';
import {
  LOCATION_OPTIONS,
  PRICE_OPTIONS,
  SERVICE_CATEGORY_OPTIONS,
} from '../../../utils/constants';

/**
 * Hero banner principal de PetCare con caja de búsqueda multidimensional.
 */
export function HeroSearchBanner({ filters, onFilterChange, onSearch }) {
  const { t } = useTranslation();

  function handleSubmit(event) {
    event.preventDefault();
    if (onSearch) onSearch();
  }

  return (
    <div className="bg-gradient-to-br from-brand-800 via-brand-700 to-brand-600 rounded-3xl p-6 md:p-10 text-white shadow-lg mb-8 relative overflow-hidden">
      <div className="max-w-3xl relative z-10">
        <span className="inline-block bg-white/15 backdrop-blur-xs text-brand-100 text-xs font-bold px-3 py-1 rounded-full mb-3">
          {t('home.hero.tag')}
        </span>
        <h1 className="text-[1.75rem] md:text-4xl font-extrabold tracking-tight leading-tight">
          {t('home.hero.title')}
        </h1>
        <p className="text-brand-100 text-base mt-2">
          {t('home.hero.description')}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-6 bg-white p-3 rounded-2xl shadow-xl grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-3 text-slate-800"
      >
        <div className="md:col-span-4">
          <label
            htmlFor="filter-category"
            className="block text-[10px] font-bold uppercase text-slate-400 px-2"
          >
            {t('home.search.serviceLabel')}
          </label>
          <select
            id="filter-category"
            value={filters.category}
            onChange={e => onFilterChange('category', e.target.value)}
            className="w-full px-2 py-1.5 text-sm font-semibold bg-transparent border-0 outline-none cursor-pointer text-slate-800"
          >
            {SERVICE_CATEGORY_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>
                {t(option.labelKey)}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-4 border-t border-slate-200 pt-2 md:border-t-0 md:pt-0 md:border-l md:pl-3">
          <label
            htmlFor="filter-location"
            className="block text-[10px] font-bold uppercase text-slate-400 px-2"
          >
            {t('home.search.locationLabel')}
          </label>
          <select
            id="filter-location"
            value={filters.location}
            onChange={e => onFilterChange('location', e.target.value)}
            className="w-full px-2 py-1.5 text-sm font-semibold bg-transparent border-0 outline-none cursor-pointer text-slate-800"
          >
            {LOCATION_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>
                {t(option.labelKey)}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2 border-t border-slate-200 pt-2 md:border-t-0 md:pt-0 md:border-l md:pl-3">
          <label
            htmlFor="filter-price"
            className="block text-[10px] font-bold uppercase text-slate-400 px-2"
          >
            {t('home.search.priceLabel')}
          </label>
          <select
            id="filter-price"
            value={String(filters.maxPrice)}
            onChange={e => onFilterChange('maxPrice', e.target.value)}
            className="w-full px-2 py-1.5 text-sm font-semibold bg-transparent border-0 outline-none cursor-pointer text-slate-800"
          >
            {PRICE_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>
                {t(option.labelKey)}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2 flex items-center">
          <button
            type="submit"
            className="w-full h-full p-3 bg-coral-500 hover:bg-coral-600 text-white font-bold text-sm rounded-xl border-0 shadow-md cursor-pointer flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>🔍</span> {t('home.search.submitButton')}
          </button>
        </div>
      </form>
    </div>
  );
}
