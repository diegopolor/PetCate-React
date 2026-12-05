import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ModuleHeader } from '../../components/common/ModuleHeader';
import { LoginForm } from './components/LoginForm';
import { LoginPromoCard } from './components/LoginPromoCard';
import { PasswordRecoveryForm } from './components/PasswordRecoveryForm';

/**
 * Página de inicio de sesión y recuperación de acceso.
 */
export function LoginPage() {
  const { t } = useTranslation();
  const [isRecovering, setIsRecovering] = useState(false);

  return (
    <section className="animate-fade-in">
      <ModuleHeader
        tag={t('auth.login.tag')}
        title={t('auth.login.title')}
        hint={t('auth.login.hint')}
      />

      <div className="grid grid-cols-1 min-[900px]:grid-cols-12 gap-6 items-stretch">
        <LoginPromoCard />

        <div className="min-[900px]:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm flex flex-col justify-center">
          {isRecovering ? (
            <PasswordRecoveryForm onBack={() => setIsRecovering(false)} />
          ) : (
            <LoginForm onForgotPassword={() => setIsRecovering(true)} />
          )}
        </div>
      </div>
    </section>
  );
}
