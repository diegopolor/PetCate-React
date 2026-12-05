import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TextInput } from './TextInput';

/**
 * Campo de contraseña con botón para mostrar u ocultar el valor.
 */
export function PasswordInput({ id, ...props }) {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="relative flex items-center">
      <TextInput
        id={id}
        type={isVisible ? 'text' : 'password'}
        className="pr-20"
        {...props}
      />
      <button
        type="button"
        onClick={() => setIsVisible(prev => !prev)}
        className="absolute right-3 text-xs font-bold text-slate-500 hover:text-slate-800 bg-slate-100 border-0 px-2 py-1 rounded cursor-pointer transition-colors"
      >
        {isVisible ? t('auth.common.hide') : t('auth.common.show')}
      </button>
    </div>
  );
}
