const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+\d][\d\s-]{6,}$/;
export const MIN_PASSWORD_LENGTH = 8;

const isBlank = value => !String(value ?? '').trim();

/**
 * Cada validador devuelve la clave i18n del error o null si el valor es válido.
 */
export const validateRequired = (value, errorKey) =>
  isBlank(value) ? errorKey : null;

export function validateEmail(value) {
  if (isBlank(value)) return 'auth.errors.emailRequired';
  return EMAIL_PATTERN.test(value.trim()) ? null : 'auth.errors.emailInvalid';
}

export function validatePhone(value) {
  if (isBlank(value)) return 'auth.errors.phoneRequired';
  return PHONE_PATTERN.test(value.trim()) ? null : 'auth.errors.phoneInvalid';
}

export const validateLoginPassword = value =>
  validateRequired(value, 'auth.errors.passwordRequired');

/**
 * Puntaje de robustez (0-3): longitud mínima, mayúscula y número.
 */
export function getPasswordScore(value = '') {
  return [
    value.length >= MIN_PASSWORD_LENGTH,
    /[A-Z]/.test(value),
    /[0-9]/.test(value),
  ].filter(Boolean).length;
}

export function validateNewPassword(value) {
  if (isBlank(value)) return 'auth.errors.passwordRequired';
  return getPasswordScore(value) === 3 ? null : 'auth.errors.passwordWeak';
}

export function validatePasswordConfirmation(password, confirmation) {
  if (isBlank(confirmation)) return 'auth.errors.confirmRequired';
  return password === confirmation ? null : 'auth.errors.confirmMismatch';
}

/**
 * Ejecuta un esquema { campo: (valores) => errorKey|null } y devuelve solo los errores.
 */
export function runValidators(schema, values) {
  return Object.entries(schema).reduce((errors, [field, validate]) => {
    const error = validate(values);
    return error ? { ...errors, [field]: error } : errors;
  }, {});
}
