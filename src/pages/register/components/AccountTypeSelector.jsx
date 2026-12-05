import { useTranslation } from 'react-i18next';
import { ACCOUNT_TYPES } from '../registerOptions';

/**
 * Selector del tipo de cuenta (propietario o proveedor).
 */
export function AccountTypeSelector({ value, onChange }) {
  const { t } = useTranslation();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
      {ACCOUNT_TYPES.map(({ value: type, icon }) => {
        const isActive = type === value;
        return (
          <button
            key={type}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(type)}
            className={`cursor-pointer p-5 rounded-[20px] border-2 flex items-start gap-4 text-left font-[inherit] transition-all ${
              isActive
                ? 'border-brand-600 bg-brand-50/60'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <div
              className={`w-12 h-12 rounded-[20px] flex items-center justify-center text-2xl shrink-0 ${
                isActive
                  ? 'bg-brand-600 text-white'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              {icon}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-extrabold text-slate-900">
                  {t(`auth.register.types.${type}.title`)}
                </h4>
                {isActive ? (
                  <span className="text-[10px] font-bold bg-brand-600 text-white px-2 py-0.5 rounded-full">
                    {t('auth.register.types.active')}
                  </span>
                ) : null}
              </div>
              <p className="text-xs text-slate-600 mt-1">
                {t(`auth.register.types.${type}.description`)}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
