import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ModuleHeader } from '../../components/common/ModuleHeader';
import { Card } from '../../components/ui/Card';

/**
 * Vista base reservada para el módulo de inicio de sesión (asignado al equipo).
 */
export function LoginPage() {
  const { t } = useTranslation();

  return (
    <section className="animate-fade-in">
      <ModuleHeader
        tag={t('placeholders.login.tag')}
        title={t('placeholders.login.title')}
        hint={t('placeholders.login.hint')}
      />
      <Card className="p-8 text-center">
        <p className="text-sm text-slate-600 mb-4">
          {t('placeholders.login.description')}
        </p>
        <Link
          to="/"
          className="text-xs font-bold text-brand-600 hover:text-brand-700 underline"
        >
          {t('nav.backToExplore')}
        </Link>
      </Card>
    </section>
  );
}
