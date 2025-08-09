export type FieldType = 
  | 'text' 
  | 'number' 
  | 'textarea' 
  | 'select' 
  | 'radio' 
  | 'checkbox' 
  | 'date'
  | 'email';

export type ValidationRule = 
  | 'notEmpty' 
  | 'minLength' 
  | 'maxLength' 
  | 'email' 
  | 'password' 
  | 'custom';

export interface ValidationConfig {
  type: ValidationRule;
  value?: string | number;
  message: string;
}

export interface SelectOption {
  label: string;
  value: string;
}

export interface FormField {
  id: string;
  type: FieldType;
  label: string;
  required: boolean;
  defaultValue?: string | number | boolean;
  validation: ValidationConfig[];
  options?: SelectOption[]; // For select, radio fields
  isDerived: boolean;
  parentFields?: string[]; // IDs of parent fields for derived fields
  formula?: string; // Formula for derived field computation
  order: number;
}

export interface Form {
  id: string;
  name: string;
  fields: FormField[];
  createdAt: string;
  updatedAt: string;
}

export interface FormValues {
  [fieldId: string]: string | number | boolean | string[];
}

export interface FormBuilderState {
  currentForm: Form | null;
  savedForms: Form[];
  previewValues: FormValues;
  isPreviewMode: boolean;
}
