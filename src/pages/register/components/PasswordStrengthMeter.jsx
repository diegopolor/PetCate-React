import { useTranslation } from 'react-i18next';

const LEVELS = {
  3: {
    key: 'strong',
    width: 'w-full',
    bar: 'bg-emerald-500',
    text: 'text-emerald-700',
  },
  2: {
    key: 'medium',
    width: 'w-[66%]',
    bar: 'bg-amber-500',
    text: 'text-amber-700',
  },
  1: {
    key: 'weak',
    width: 'w-[30%]',
    bar: 'bg-rose-500',
    text: 'text-rose-600',
  },
  0: {
    key: 'weak',
    width: 'w-[30%]',
    bar: 'bg-rose-500',
    text: 'text-rose-600',
  },
};

/**
 * Medidor visual de robustez de contraseña (score 0-3).
 */
export function PasswordStrengthMeter({ score }) {
  const { t } = useTranslation();
  const level = LEVELS[score];

  return (
    <>
      <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden mt-2">
        <div
          className={`h-full transition-all duration-300 ${level.width} ${level.bar}`}
        />
      </div>
      <p className={`text-[11px] font-semibold mt-1 ${level.text}`}>
        {t(`auth.register.strength.${level.key}`)}
      </p>
    </>
  );
}
