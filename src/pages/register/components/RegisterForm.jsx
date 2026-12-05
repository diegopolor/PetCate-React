import { useTranslation } from 'react-i18next';
import { Alert } from '../../../components/ui/Alert';
import { Button } from '../../../components/ui/Button';
import { FormField } from '../../../components/ui/FormField';
import { SelectInput, TextInput } from '../../../components/ui/TextInput';
import { useRegisterForm } from '../hooks/useRegisterForm';
import { LOCATION_OPTIONS } from '../registerOptions';
import { AccountTypeSelector } from './AccountTypeSelector';
import { PasswordStrengthMeter } from './PasswordStrengthMeter';
import { ProviderExtraFields } from './ProviderExtraFields';

const GRID_CLASSES = 'grid grid-cols-1 md:grid-cols-2 gap-4 mb-5';

/**
 * Selector de tipo de cuenta y formulario completo de registro.
 */
export function RegisterForm() {
  const { t } = useTranslation();
  const {
    values,
    errors,
    passwordScore,
    submitErrorKey,
    isSuccess,
    isSubmitting,
    setField,
    handleSubmit,
  } = useRegisterForm();

  const translate = key => (key ? t(key) : undefined);
  const bind = field => ({
    value: values[field],
    hasError: Boolean(errors[field]),
    onChange: event => setField(field, event.target.value),
  });
  const isProvider = values.role === 'provider';

  return (
    <>
      <AccountTypeSelector
        value={values.role}
        onChange={role => setField('role', role)}
      />

      {submitErrorKey ? <Alert>{t(submitErrorKey)}</Alert> : null}
      {isSuccess ? (
        <Alert variant="success">{t('auth.register.form.success')}</Alert>
      ) : null}

      <form onSubmit={handleSubmit} noValidate>
        <div className={GRID_CLASSES}>
          <FormField
            id="reg-name"
            label={t(
              isProvider
                ? 'auth.register.form.nameProvider'
                : 'auth.register.form.nameOwner'
            )}
            error={translate(errors.name)}
          >
            <TextInput
              id="reg-name"
              type="text"
              autoComplete="name"
              {...bind('name')}
            />
          </FormField>
          <FormField id="reg-location" label={t('auth.register.form.location')}>
            <SelectInput id="reg-location" {...bind('location')}>
              {LOCATION_OPTIONS.map(option => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </SelectInput>
          </FormField>
        </div>

        {isProvider ? (
          <ProviderExtraFields values={values} onChange={setField} />
        ) : null}

        <div className={GRID_CLASSES}>
          <FormField
            id="reg-email"
            label={t('auth.register.form.email')}
            error={translate(errors.email)}
          >
            <TextInput
              id="reg-email"
              type="email"
              autoComplete="email"
              placeholder={t('auth.register.form.emailPlaceholder')}
              {...bind('email')}
            />
          </FormField>
          <FormField
            id="reg-phone"
            label={t('auth.register.form.phone')}
            error={translate(errors.phone)}
          >
            <TextInput
              id="reg-phone"
              type="tel"
              autoComplete="tel"
              {...bind('phone')}
            />
          </FormField>
        </div>

        <div className={GRID_CLASSES}>
          <FormField
            id="reg-pass"
            label={t('auth.register.form.password')}
            error={translate(errors.password)}
          >
            <TextInput
              id="reg-pass"
              type="password"
              autoComplete="new-password"
              {...bind('password')}
            />
            {values.password ? (
              <PasswordStrengthMeter score={passwordScore} />
            ) : null}
          </FormField>
          <FormField
            id="reg-pass-confirm"
            label={t('auth.register.form.confirm')}
            error={translate(errors.confirmPassword)}
          >
            <TextInput
              id="reg-pass-confirm"
              type="password"
              autoComplete="new-password"
              {...bind('confirmPassword')}
            />
          </FormField>
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between items-stretch gap-4 pt-4 border-t border-slate-100">
          <div>
            <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                className="accent-brand-600"
                checked={values.acceptTerms}
                onChange={event =>
                  setField('acceptTerms', event.target.checked)
                }
              />
              {t('auth.register.form.terms')}
            </label>
            {errors.acceptTerms ? (
              <p
                role="alert"
                className="text-[11px] font-semibold text-rose-600 mt-1"
              >
                {t(errors.acceptTerms)}
              </p>
            ) : null}
          </div>
          <Button
            type="submit"
            variant="primaryCoral"
            className="w-full md:w-auto"
            disabled={isSubmitting || isSuccess}
          >
            {isSubmitting
              ? t('auth.register.form.submitting')
              : t('auth.register.form.submit')}
          </Button>
        </div>
      </form>
    </>
  );
}
