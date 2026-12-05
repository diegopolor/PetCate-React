import { useTranslation } from 'react-i18next';
import { FormField } from '../../../components/ui/FormField';
import { SelectInput, TextInput } from '../../../components/ui/TextInput';
import { PROVIDER_CATEGORIES } from '../registerOptions';

/**
 * Campos adicionales que solo aplican a cuentas de proveedor.
 */
export function ProviderExtraFields({ values, onChange }) {
  const { t } = useTranslation();

  return (
    <div className="bg-slate-50 border border-slate-200 p-4 rounded-[20px] mb-5 grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in">
      <FormField id="reg-category" label={t('auth.register.form.category')}>
        <SelectInput
          id="reg-category"
          value={values.category}
          onChange={event => onChange('category', event.target.value)}
        >
          {PROVIDER_CATEGORIES.map(({ value, labelKey }) => (
            <option key={value} value={value}>
              {t(labelKey)}
            </option>
          ))}
        </SelectInput>
      </FormField>
      <FormField id="reg-address" label={t('auth.register.form.address')}>
        <TextInput
          id="reg-address"
          type="text"
          value={values.address}
          placeholder={t('auth.register.form.addressPlaceholder')}
          onChange={event => onChange('address', event.target.value)}
        />
      </FormField>
    </div>
  );
}
