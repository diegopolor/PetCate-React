import { useTranslation } from 'react-i18next';

/**
 * Columna izquierda del login: propuesta de valor y testimonio.
 */
export function LoginPromoCard() {
  const { t } = useTranslation();
  const perks = t('auth.login.promo.perks', { returnObjects: true });

  return (
    <div className="min-[900px]:col-span-5 rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden shadow-xl text-white bg-[linear-gradient(135deg,var(--color-brand-800),var(--color-brand-700)_50%,#0f4c4a)]">
      <div>
        <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold mb-6">
          <span>🛡️</span> {t('auth.login.promo.badge')}
        </div>
        <h3 className="text-[1.75rem] font-extrabold leading-tight mb-4">
          {t('auth.login.promo.title')}
        </h3>
        <p className="text-brand-100 text-sm leading-[1.6] mb-6">
          {t('auth.login.promo.description')}
        </p>

        <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-[20px] p-4 mt-4">
          <p className="text-xs italic text-brand-50 mb-3">
            {t('auth.login.promo.quote')}
          </p>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-coral-500 flex items-center justify-center font-bold text-xs">
              LM
            </div>
            <div>
              <div className="text-xs font-bold">
                {t('auth.login.promo.author')}
              </div>
              <div className="text-[11px] text-brand-200">
                {t('auth.login.promo.authorSub')}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-white/15 flex items-center justify-between gap-2 text-xs text-brand-100">
        {perks.map(perk => (
          <span key={perk}>{perk}</span>
        ))}
      </div>
    </div>
  );
}
