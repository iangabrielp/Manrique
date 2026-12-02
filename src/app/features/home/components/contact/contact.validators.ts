import { AbstractControl, ValidationErrors } from '@angular/forms';

export function trimmedRequired(control: AbstractControl): ValidationErrors | null {
  const value = typeof control.value === 'string' ? control.value.trim() : control.value;

  return value ? null : { required: true };
}

export function phoneValidator(control: AbstractControl): ValidationErrors | null {
  const value = typeof control.value === 'string' ? control.value.trim() : '';

  if (!value) {
    return null;
  }

  if (!/^\+?[\d\s().-]+$/.test(value)) {
    return { phone: true };
  }

  const digits = value.replace(/\D/g, '');

  return digits.length >= 7 && digits.length <= 15 ? null : { phone: true };
}
