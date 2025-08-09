import { ValidationConfig, FormValues } from '../types/form';

export const validateField = (
  value: any,
  validations: ValidationConfig[],
  fieldLabel: string
): string[] => {
  const errors: string[] = [];

  validations.forEach(validation => {
    switch (validation.type) {
      case 'notEmpty':
        if (!value || (typeof value === 'string' && value.trim() === '')) {
          errors.push(validation.message || `${fieldLabel} is required`);
        }
        break;

      case 'minLength':
        if (value && typeof value === 'string' && value.length < (validation.value as number)) {
          errors.push(validation.message || `${fieldLabel} must be at least ${validation.value} characters`);
        }
        break;

      case 'maxLength':
        if (value && typeof value === 'string' && value.length > (validation.value as number)) {
          errors.push(validation.message || `${fieldLabel} must be no more than ${validation.value} characters`);
        }
        break;

      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (value && typeof value === 'string' && !emailRegex.test(value)) {
          errors.push(validation.message || `${fieldLabel} must be a valid email address`);
        }
        break;

      case 'password':
        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/;
        if (value && typeof value === 'string' && !passwordRegex.test(value)) {
          errors.push(validation.message || `${fieldLabel} must be at least 8 characters and contain at least one letter and one number`);
        }
        break;

      case 'custom':
        // For custom validation, the message should contain the validation logic
        if (validation.value && typeof validation.value === 'string') {
          try {
            // eslint-disable-next-line no-new-func
            const isValid = new Function('value', validation.value)(value);
            if (!isValid) {
              errors.push(validation.message || `${fieldLabel} validation failed`);
            }
          } catch (error) {
            console.error('Custom validation error:', error);
            errors.push(`${fieldLabel} validation error`);
          }
        }
        break;
    }
  });

  return errors;
};

export const validateForm = (
  values: FormValues,
  fields: any[]
): { [fieldId: string]: string[] } => {
  const errors: { [fieldId: string]: string[] } = {};

  fields.forEach(field => {
    const value = values[field.id];
    const fieldErrors = validateField(value, field.validation, field.label);
    
    if (fieldErrors.length > 0) {
      errors[field.id] = fieldErrors;
    }
  });

  return errors;
};
