import { useState } from 'react';
import { useAuth } from '../../../context/useAuth';
import { getAuthErrorKey } from '../../../utils/authRoutes';
import { ROLES } from '../../../utils/roles';
import {
  runValidators,
  validateEmail,
  validateLoginPassword,
} from '../../../utils/validations';

const INITIAL_VALUES = {
  role: ROLES.OWNER,
  email: '',
  password: '',
  remember: true,
};

const SCHEMA = {
  email: ({ email }) => validateEmail(email),
  password: ({ password }) => validateLoginPassword(password),
};

/**
 * Estado y envío del formulario de inicio de sesión. Tras un login correcto
 * la redirección la resuelve GuestRoute según el rol del usuario.
 */
export function useLoginForm() {
  const { login } = useAuth();
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [submitErrorKey, setSubmitErrorKey] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function setField(field, value) {
    setValues(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: undefined }));
    setSubmitErrorKey(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = runValidators(SCHEMA, values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    setSubmitErrorKey(null);
    try {
      await login(values);
    } catch (error) {
      setSubmitErrorKey(getAuthErrorKey(error));
      setIsSubmitting(false);
    }
  }

  return {
    values,
    errors,
    submitErrorKey,
    isSubmitting,
    setField,
    handleSubmit,
  };
}
