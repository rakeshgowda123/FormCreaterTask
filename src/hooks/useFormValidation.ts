import { useMemo } from 'react';
import { FormField, FormData, FormValidationError, ValidationRule } from '../types/form';

export const useFormValidation = (fields: FormField[], formData: FormData) => {
  const validateField = (field: FormField, value: any): string | null => {
    // Skip validation for derived fields as they are calculated
    if (field.isDerived) return null;

    for (const rule of field.validationRules) {
      const error = validateRule(rule, value, field.label);
      if (error) return error;
    }

    return null;
  };

  const validateRule = (rule: ValidationRule, value: any, fieldLabel: string): string | null => {
    switch (rule.type) {
      case 'required':
        if (!value || (typeof value === 'string' && value.trim() === '')) {
          return rule.message || `${fieldLabel} is required`;
        }
        break;

      case 'minLength':
        if (value && typeof value === 'string' && value.length < rule.value) {
          return rule.message || `${fieldLabel} must be at least ${rule.value} characters`;
        }
        break;

      case 'maxLength':
        if (value && typeof value === 'string' && value.length > rule.value) {
          return rule.message || `${fieldLabel} must be no more than ${rule.value} characters`;
        }
        break;

      case 'email':
        if (value && typeof value === 'string') {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(value)) {
            return rule.message || `${fieldLabel} must be a valid email address`;
          }
        }
        break;

      case 'customPassword':
        if (value && typeof value === 'string') {
          const hasMinLength = value.length >= 8;
          const hasNumber = /\d/.test(value);
          
          if (!hasMinLength || !hasNumber) {
            return rule.message || `${fieldLabel} must be at least 8 characters and contain a number`;
          }
        }
        break;
    }

    return null;
  };

  const validationErrors = useMemo(() => {
    const errors: FormValidationError[] = [];

    fields.forEach(field => {
      const value = formData[field.id];
      const error = validateField(field, value);
      
      if (error) {
        errors.push({
          fieldId: field.id,
          message: error,
        });
      }
    });

    return errors;
  }, [fields, formData]);

  const isFormValid = validationErrors.length === 0;

  return {
    validationErrors,
    isFormValid,
    validateField,
  };
};