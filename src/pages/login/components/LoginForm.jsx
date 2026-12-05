import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Alert } from '../../../components/ui/Alert';
import { Button } from '../../../components/ui/Button';
import { FormField } from '../../../components/ui/FormField';
import { PasswordInput } from '../../../components/ui/PasswordInput';
import { TextInput } from '../../../components/ui/TextInput';
import { useLoginForm } from '../hooks/useLoginForm';
import { RoleSelector } from './RoleSelector';

const LINK_CLASSES =
  'text-xs font-bold text-brand-600 hover:text-brand-700 underline bg-transparent border-0 cursor-pointer p-0 font-[inherit]';

/**
 * Formulario de inicio de sesión (vista principal de la columna derecha).
 */
export function LoginForm({ onForgotPassword }) {
  const { t } = useTranslation();
  const {
    values,
    errors,
    submitErrorKey,
    welcomeName,
    isSubmitting,
    setField,
    handleSubmit,
  } = useLoginForm();

  const translate = key => (key ? t(key) : undefined);

  return (
    <div>
      <div className="flex items-center justify-between flex-wrap gap-2 mb-6">
        <div>
          <h3 className="text-2xl font-extrabold text-slate-900">
            {t('auth.login.form.title')}
          </h3>
          <p className="text-sm text-slate-500">
            {t('auth.login.form.subtitle')}
          </p>
        </div>
        <Link to="/register" className={LINK_CLASSES}>
          {t('auth.login.form.noAccount')}
        </Link>
      </div>

      <RoleSelector
        value={values.role}
        onChange={role => setField('role', role)}
      />

      {submitErrorKey ? <Alert>{t(submitErrorKey)}</Alert> : null}
      {welcomeName ? (
        <Alert variant="success">
          {t('auth.login.form.welcome', { name: welcomeName })}
        </Alert>
      ) : null}

      <form onSubmit={handleSubmit} noValidate>
        <FormField
          id="login-email"
          label={t('auth.login.form.emailLabel')}
          error={translate(errors.email)}
          className="mb-4"
        >
          <TextInput
            id="login-email"
            type="email"
            autoComplete="email"
            value={values.email}
            hasError={Boolean(errors.email)}
            placeholder={t('auth.login.form.emailPlaceholder')}
            onChange={event => setField('email', event.target.value)}
          />
        </FormField>

        <FormField
          id="login-password"
          label={t('auth.login.form.passwordLabel')}
          error={translate(errors.password)}
          className="mb-4"
          labelAside={
            <button
              type="button"
              onClick={onForgotPassword}
              className={LINK_CLASSES}
            >
              {t('auth.login.form.forgot')}
            </button>
          }
        >
          <PasswordInput
            id="login-password"
            autoComplete="current-password"
            value={values.password}
            hasError={Boolean(errors.password)}
            placeholder={t('auth.login.form.passwordPlaceholder')}
            onChange={event => setField('password', event.target.value)}
          />
        </FormField>

        <div className="flex items-center justify-between mb-5 text-xs">
          <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              className="accent-brand-600"
              checked={values.remember}
              onChange={event => setField('remember', event.target.checked)}
            />
            {t('auth.login.form.remember')}
          </label>
        </div>

        <Button
          type="submit"
          variant="primaryBrand"
          disabled={isSubmitting || Boolean(welcomeName)}
        >
          <span>
            {isSubmitting
              ? t('auth.login.form.submitting')
              : t('auth.login.form.submit')}
          </span>
          <span>→</span>
        </Button>
      </form>
    </div>
  );
}
