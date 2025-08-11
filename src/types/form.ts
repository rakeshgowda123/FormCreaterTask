export type FieldType = 'text' | 'number' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'date';

export interface ValidationRule {
  id: string;
  type: 'required' | 'minLength' | 'maxLength' | 'email' | 'customPassword';
  value?: any;
  message: string;
}

export interface SelectOption {
  label: string;
  value: string;
}

export interface DerivedFieldLogic {
  parentFields: string[];
  formula: string; // e.g., "field1 + field2" or custom logic
  type: 'calculation' | 'concatenation' | 'conditional';
}

export interface FormField {
  id: string;
  type: FieldType;
  label: string;
  required: boolean;
  defaultValue?: any;
  placeholder?: string;
  validationRules: ValidationRule[];
  
  // Field specific properties
  options?: SelectOption[]; // for select, radio
  multiple?: boolean; // for select, checkbox
  
  // Derived field properties
  isDerived?: boolean;
  derivedLogic?: DerivedFieldLogic;
  
  // UI properties
  order: number;
}

export interface FormSchema {
  id: string;
  name: string;
  description?: string;
  fields: FormField[];
  createdAt: string;
  updatedAt: string;
}

export interface FormData {
  [fieldId: string]: any;
}

export interface FormValidationError {
  fieldId: string;
  message: string;
}

export interface FormBuilderState {
  currentForm: FormSchema | null;
  savedForms: FormSchema[];
  isLoading: boolean;
  error: string | null;
}

export interface PreviewState {
  formData: FormData;
  validationErrors: FormValidationError[];
  isSubmitting: boolean;
}