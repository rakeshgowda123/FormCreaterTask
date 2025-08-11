import { useMemo } from 'react';
import { FormField, FormData } from '../types/form';

export const useDerivedFields = (fields: FormField[], formData: FormData) => {
  const calculateDerivedValue = (field: FormField): any => {
    if (!field.isDerived || !field.derivedLogic) return undefined;

    const { parentFields, formula, type } = field.derivedLogic;

    // Get parent field values
    const parentValues = parentFields.map(parentId => {
      const parentField = fields.find(f => f.id === parentId);
      const value = formData[parentId];
      return { field: parentField, value };
    });

    try {
      switch (type) {
        case 'calculation':
          return calculateFormula(formula, parentValues);
        
        case 'concatenation':
          return concatenateValues(parentValues);
        
        case 'conditional':
          return evaluateConditional(formula, parentValues);
        
        default:
          return undefined;
      }
    } catch (error) {
      console.error('Error calculating derived field:', error);
      return undefined;
    }
  };

  const calculateFormula = (formula: string, parentValues: any[]): number | undefined => {
    // Simple formula evaluation for basic math operations
    // Replace field references with actual values
    let expression = formula;
    
    parentValues.forEach((parent, index) => {
      const fieldRef = `field${index + 1}`;
      const value = parseFloat(parent.value) || 0;
      expression = expression.replace(new RegExp(fieldRef, 'g'), value.toString());
    });

    // Safely evaluate basic math expressions
    try {
      // Only allow basic math operations for security
      if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
        throw new Error('Invalid formula');
      }
      
      return Function(`"use strict"; return (${expression})`)();
    } catch (error) {
      return undefined;
    }
  };

  const concatenateValues = (parentValues: any[]): string => {
    return parentValues
      .map(parent => parent.value || '')
      .filter(value => value.toString().trim() !== '')
      .join(' ');
  };

  const evaluateConditional = (formula: string, parentValues: any[]): any => {
    // Simple conditional logic
    // Example: "if field1 > 18 then 'Adult' else 'Minor'"
    const value1 = parentValues[0]?.value;
    
    if (formula.includes('age')) {
      // Special case for age calculation from date
      if (value1 && parentValues[0]?.field?.type === 'date') {
        const birthDate = new Date(value1);
        const today = new Date();
        const age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
          return age - 1;
        }
        return age;
      }
    }

    return value1;
  };

  // Calculate all derived field values
  const derivedValues = useMemo(() => {
    const values: FormData = {};
    
    fields
      .filter(field => field.isDerived)
      .forEach(field => {
        values[field.id] = calculateDerivedValue(field);
      });

    return values;
  }, [fields, formData]);

  return derivedValues;
};