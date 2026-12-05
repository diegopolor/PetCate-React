import { describe, expect, it } from 'vitest';
import {
  getPasswordScore,
  runValidators,
  validateEmail,
  validateNewPassword,
  validatePasswordConfirmation,
  validatePhone,
} from './validations';

describe('validations', () => {
  it('rechaza correos vacíos o con formato inválido', () => {
    expect(validateEmail('')).toBe('auth.errors.emailRequired');
    expect(validateEmail('   ')).toBe('auth.errors.emailRequired');
    expect(validateEmail('sin-arroba')).toBe('auth.errors.emailInvalid');
    expect(validateEmail('a@b')).toBe('auth.errors.emailInvalid');
    expect(validateEmail('laura@petcare.co')).toBeNull();
  });

  it('valida teléfonos', () => {
    expect(validatePhone('')).toBe('auth.errors.phoneRequired');
    expect(validatePhone('abc')).toBe('auth.errors.phoneInvalid');
    expect(validatePhone('315 842 9102')).toBeNull();
    expect(validatePhone('+57 315 842 9102')).toBeNull();
  });

  it('calcula la robustez de la contraseña', () => {
    expect(getPasswordScore('abc')).toBe(0);
    expect(getPasswordScore('abcdefgh')).toBe(1);
    expect(getPasswordScore('Abcdefgh')).toBe(2);
    expect(getPasswordScore('Abcdefg1')).toBe(3);
  });

  it('exige contraseñas fuertes en el registro', () => {
    expect(validateNewPassword('')).toBe('auth.errors.passwordRequired');
    expect(validateNewPassword('abc12')).toBe('auth.errors.passwordWeak');
    expect(validateNewPassword('PetCare2026')).toBeNull();
  });

  it('valida la confirmación de contraseña', () => {
    expect(validatePasswordConfirmation('A1', '')).toBe(
      'auth.errors.confirmRequired'
    );
    expect(validatePasswordConfirmation('A1', 'B2')).toBe(
      'auth.errors.confirmMismatch'
    );
    expect(validatePasswordConfirmation('A1', 'A1')).toBeNull();
  });

  it('runValidators devuelve solo los campos con error', () => {
    const errors = runValidators(
      {
        email: v => validateEmail(v.email),
        phone: v => validatePhone(v.phone),
      },
      { email: 'x', phone: '315 842 9102' }
    );
    expect(errors).toEqual({ email: 'auth.errors.emailInvalid' });
  });
});
