import { useState } from 'react';
import { useAuth } from '../../../context/useAuth';
import { getAuthErrorKey } from '../../../utils/authRoutes';
import { ROLES } from '../../../utils/roles';
import {
  getPasswordScore,
  runValidators,
  validateEmail,
  validateNewPassword,
  validatePasswordConfirmation,
  validatePhone,
  validateRequired,
} from '../../../utils/validations';
import { LOCATION_OPTIONS, PROVIDER_CATEGORIES } from '../registerOptions';

const INITIAL_VALUES = {
  role: ROLES.OWNER,
  name: '',
  location: LOCATION_OPTIONS[0],
  category: PROVIDER_CATEGORIES[0].value,
  address: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  acceptTerms: false,
};

const SCHEMA = {
  name: ({ name }) => validateRequired(name, 'auth.errors.nameRequired'),
  email: ({ email }) => validateEmail(email),
  phone: ({ phone }) => validatePhone(phone),
  password: ({ password }) => validateNewPassword(password),
  confirmPassword: ({ password, confirmPassword }) =>
    validatePasswordConfirmation(password, confirmPassword),
  acceptTerms: ({ acceptTerms }) =>
    acceptTerms ? null : 'auth.errors.termsRequired',
};

const BASE_FIELDS = ['role', 'name', 'location', 'email', 'phone', 'password'];
const PROVIDER_FIELDS = ['category', 'address'];

function buildPayload(values) {
  const fields =
    values.role === ROLES.PROVIDER
      ? [...BASE_FIELDS, ...PROVIDER_FIELDS]
      : BASE_FIELDS;
  return Object.fromEntries(fields.map(field => [field, values[field]]));
}

/**
 * Estado, validación y envío del formulario de registro.
 */
export function useRegisterForm() {
  const { register } = useAuth();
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
      await register(buildPayload(values));
    } catch (error) {
      setSubmitErrorKey(getAuthErrorKey(error));
      setIsSubmitting(false);
    }
  }

  return {
    values,
    errors,
    passwordScore: getPasswordScore(values.password),
    submitErrorKey,
    isSubmitting,
    setField,
    handleSubmit,
  };
}
