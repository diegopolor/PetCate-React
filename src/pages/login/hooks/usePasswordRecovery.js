import { useState } from 'react';
import { runValidators, validateEmail } from '../../../utils/validations';

const SCHEMA = { email: ({ email }) => validateEmail(email) };

/**
 * Recuperación de contraseña simulada: valida el correo y confirma el envío.
 * No existe backend de correo; solo representa el flujo del diseño original.
 */
export function usePasswordRecovery() {
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [isSent, setIsSent] = useState(false);

  function handleChange(value) {
    setEmail(value);
    setErrors({});
    setIsSent(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = runValidators(SCHEMA, { email });
    setErrors(validationErrors);
    setIsSent(Object.keys(validationErrors).length === 0);
  }

  return { email, errors, isSent, handleChange, handleSubmit };
}
