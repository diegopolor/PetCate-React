import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES } from '../../i18n';

/**
 * Selector de idioma reutilizable con estado activo persistido por i18next.
 */
export function LanguageSwitcher({
  languages = SUPPORTED_LANGUAGES,
  className = '',
}) {
  const { i18n, t } = useTranslation();
  const currentLang = (i18n.resolvedLanguage || i18n.language || 'es').slice(
    0,
    2
  );

  return (
    <div
      role="group"
      aria-label={t('nav.languageAriaLabel')}
      className={`inline-flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 ${className}`.trim()}
    >
      {languages.map(lang => {
        const isActive = currentLang === lang.code;
        return (
          <button
            key={lang.code}
            type="button"
            title={lang.name}
            aria-pressed={isActive}
            onClick={() => i18n.changeLanguage(lang.code)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border-0 cursor-pointer transition-all ${
              isActive
                ? 'bg-brand-600 text-white shadow-xs'
                : 'bg-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {lang.label}
          </button>
        );
      })}
    </div>
  );
}

