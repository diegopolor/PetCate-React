import { useTranslation } from 'react-i18next';
import { ROLES } from '../../../utils/roles';

const ROLE_OPTIONS = [
  { value: ROLES.OWNER, icon: '🐕' },
  { value: ROLES.PROVIDER, icon: '🏥' },
];

/**
 * Selector de perfil (propietario / proveedor) del formulario de login.
 */
export function RoleSelector({ value, onChange }) {
  const { t } = useTranslation();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
      {ROLE_OPTIONS.map(({ value: role, icon }) => {
        const isActive = role === value;
        return (
          <button
            key={role}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(role)}
            className={`p-3.5 rounded-[20px] border-2 text-left cursor-pointer flex items-center gap-3 font-[inherit] transition-all ${
              isActive
                ? 'border-brand-600 bg-brand-50/70'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <span className="text-2xl">{icon}</span>
            <div>
              <div className="text-sm font-bold text-slate-900">
                {t(`auth.login.form.roles.${role}.title`)}
              </div>
              <div className="text-[11px] text-slate-500">
                {t(`auth.login.form.roles.${role}.subtitle`)}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
