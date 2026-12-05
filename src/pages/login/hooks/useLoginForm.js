import { useState } from 'react';
import { useAuth } from '../../../context/useAuth';
import { useRedirectAfterDelay } from '../../../hooks/useRedirectAfterDelay';
import { ROLE_HOME_ROUTE, getAuthErrorKey } from '../../../utils/authRoutes';
import {
  runValidators,
  validateEmail,
  validateLoginPassword,
} from '../../../utils/validations';

const INITIAL_VALUES = {
  role: 'owner',
  email: '',
  password: '',
  remember: true,
};

const SCHEMA = {
  email: ({ email }) => validateEmail(email),
  password: ({ password }) => validateLoginPassword(password),
};

/**
 * Estado y envío del formulario de inicio de sesión.
 */
export function useLoginForm() {
  const { login } = useAuth();
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [submitErrorKey, setSubmitErrorKey] = useState(null);
  const [welcomeName, setWelcomeName] = useState(null);
  const [redirectTo, setRedirectTo] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useRedirectAfterDelay(redirectTo);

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
      const user = await login(values);
      setWelcomeName(user.name);
      setRedirectTo(ROLE_HOME_ROUTE[user.role] ?? '/');
    } catch (error) {
      setSubmitErrorKey(getAuthErrorKey(error));
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    values,
    errors,
    submitErrorKey,
    welcomeName,
    isSubmitting,
    setField,
    handleSubmit,
  };
}
