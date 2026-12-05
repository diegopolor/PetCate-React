import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '../../../components/ui/Button';
import { PET_SIZE_OPTIONS } from '../../../utils/constants';

const INITIAL_FORM_STATE = {
  name: '',
  breed: '',
  size: PET_SIZE_OPTIONS[0].value,
  notes: '',
};

/**
 * Formulario desplegable para registrar una nueva ficha de mascota.
 */
export function NewPetForm({ isOpen, isSubmitting, onCancel, onSubmit }) {
  const { t } = useTranslation();
  const [formValues, setFormValues] = useState(INITIAL_FORM_STATE);

  if (!isOpen) return null;

  function handleChange(field, value) {
    setFormValues(prev => ({
      ...prev,
      [field]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    await onSubmit(formValues);
    setFormValues(INITIAL_FORM_STATE);
  }

  return (
    <div className="bg-white rounded-3xl border-2 border-brand-500 p-6 mb-6 shadow-lg animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-extrabold text-lg text-slate-900">
          {t('info.form.title')}
        </h3>
        <Button
          variant="link"
          onClick={onCancel}
          className="text-slate-500 hover:text-slate-700 no-underline"
        >
          {t('info.form.cancel')}
        </Button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        <div>
          <label
            htmlFor="pet-name"
            className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
          >
            {t('info.form.nameLabel')}
          </label>
          <input
            type="text"
            id="pet-name"
            required
            placeholder={t('info.form.namePlaceholder')}
            value={formValues.name}
            onChange={e => handleChange('name', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-500/15 transition-all"
          />
        </div>

        <div>
          <label
            htmlFor="pet-breed"
            className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
          >
            {t('info.form.breedLabel')}
          </label>
          <input
            type="text"
            id="pet-breed"
            required
            placeholder={t('info.form.breedPlaceholder')}
            value={formValues.breed}
            onChange={e => handleChange('breed', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-500/15 transition-all"
          />
        </div>

        <div>
          <label
            htmlFor="pet-size"
            className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
          >
            {t('info.form.sizeLabel')}
          </label>
          <select
            id="pet-size"
            value={formValues.size}
            onChange={e => handleChange('size', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-500/15 transition-all"
          >
            {PET_SIZE_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>
                {t(option.labelKey)}
              </option>
            ))}
          </select>
        </div>

        <div className="col-span-full">
          <label
            htmlFor="pet-notes"
            className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
          >
            {t('info.form.notesLabel')}
          </label>
          <input
            type="text"
            id="pet-notes"
            required
            placeholder={t('info.form.notesPlaceholder')}
            value={formValues.notes}
            onChange={e => handleChange('notes', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-500/15 transition-all"
          />
        </div>

        <div>
          <Button
            type="submit"
            variant="primaryCoral"
            disabled={isSubmitting}
            className="w-full px-4 py-2.5"
          >
            {isSubmitting ? t('info.form.submitting') : t('info.form.submit')}
          </Button>
        </div>
      </form>
    </div>
  );
}
