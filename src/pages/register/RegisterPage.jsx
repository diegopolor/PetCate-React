import { useTranslation } from 'react-i18next';
import { ModuleHeader } from '../../components/common/ModuleHeader';
import { RegisterForm } from './components/RegisterForm';

/**
 * Página de registro de propietarios y proveedores.
 */
export function RegisterPage() {
  const { t } = useTranslation();

  return (
    <section className="animate-fade-in">
      <ModuleHeader
        tag={t('auth.register.tag')}
        title={t('auth.register.title')}
        hint={t('auth.register.hint')}
      />

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-10 max-w-4xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="bg-brand-50 text-brand-700 border border-brand-200 text-xs font-bold px-3 py-1 rounded-full">
            {t('auth.register.intro.pill')}
          </span>
          <h3 className="text-[1.75rem] font-extrabold text-slate-900 mt-2">
            {t('auth.register.intro.title')}
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            {t('auth.register.intro.subtitle')}
          </p>
        </div>

        <RegisterForm />
      </div>
    </section>
  );
}
