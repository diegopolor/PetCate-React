import { useTranslation } from 'react-i18next';

/**
 * Indicador mostrado mientras se revalida la sesión contra el servidor.
 */
export function SessionLoader() {
  const { t } = useTranslation();

  return (
    <div
      role="status"
      className="py-16 text-center text-sm font-semibold text-slate-500 animate-pulse"
    >
      {t('auth.common.loading')}
    </div>
  );
}
