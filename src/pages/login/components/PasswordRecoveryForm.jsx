import { useTranslation } from 'react-i18next';
import { Alert } from '../../../components/ui/Alert';
import { Button } from '../../../components/ui/Button';
import { FormField } from '../../../components/ui/FormField';
import { TextInput } from '../../../components/ui/TextInput';
import { usePasswordRecovery } from '../hooks/usePasswordRecovery';

/**
 * Vista de recuperación de contraseña (simulada) de la columna derecha.
 */
export function PasswordRecoveryForm({ onBack }) {
  const { t } = useTranslation();
  const { email, errors, isSent, handleChange, handleSubmit } =
    usePasswordRecovery();

  return (
    <div className="animate-fade-in">
      <button
        type="button"
        onClick={onBack}
        className="text-xs font-bold text-slate-500 hover:text-brand-700 bg-transparent border-0 cursor-pointer p-0 mb-4 inline-flex items-center gap-1 font-[inherit]"
      >
        {t('auth.login.recovery.back')}
      </button>
      <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center text-2xl mb-4">
        🔑
      </div>
      <h3 className="text-2xl font-extrabold text-slate-900 mb-1">
        {t('auth.login.recovery.title')}
      </h3>
      <p className="text-sm text-slate-500 mb-6">
        {t('auth.login.recovery.subtitle')}
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <FormField
          id="recovery-email"
          label={t('auth.login.recovery.emailLabel')}
          error={errors.email ? t(errors.email) : undefined}
          className="mb-4"
        >
          <TextInput
            id="recovery-email"
            type="email"
            autoComplete="email"
            value={email}
            hasError={Boolean(errors.email)}
            onChange={event => handleChange(event.target.value)}
          />
        </FormField>
        {isSent ? (
          <Alert variant="success">{t('auth.login.recovery.sent')}</Alert>
        ) : null}
        <Button type="submit" variant="secondaryDark">
          {t('auth.login.recovery.submit')}
        </Button>
      </form>
    </div>
  );
}
