import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { FormBuilderState, Form, FormField, FormValues } from '../types/form';

const initialState: FormBuilderState = {
  currentForm: null,
  savedForms: [],
  previewValues: {},
  isPreviewMode: false,
};

const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    // Form management
    createNewForm: (state) => {
      const newForm: Form = {
        id: Date.now().toString(),
        name: 'Untitled Form',
        fields: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      state.currentForm = newForm;
      state.previewValues = {};
    },

    loadForm: (state, action: PayloadAction<Form>) => {
      state.currentForm = action.payload;
      state.previewValues = {};
    },

    saveForm: (state, action: PayloadAction<string>) => {
      if (state.currentForm) {
        const updatedForm = {
          ...state.currentForm,
          name: action.payload,
          updatedAt: new Date().toISOString(),
        };
        
        // Remove existing form with same ID if exists
        state.savedForms = state.savedForms.filter(
          form => form.id !== updatedForm.id
        );
        
        // Add updated form
        state.savedForms.push(updatedForm);
        state.currentForm = updatedForm;
        
        // Save to localStorage
        localStorage.setItem('savedForms', JSON.stringify(state.savedForms));
      }
    },

    loadSavedForms: (state) => {
      const saved = localStorage.getItem('savedForms');
      if (saved) {
        state.savedForms = JSON.parse(saved);
      }
    },

    deleteForm: (state, action: PayloadAction<string>) => {
      state.savedForms = state.savedForms.filter(
        form => form.id !== action.payload
      );
      localStorage.setItem('savedForms', JSON.stringify(state.savedForms));
    },

    // Field management
    addField: (state, action: PayloadAction<Omit<FormField, 'id' | 'order'>>) => {
      if (state.currentForm) {
        const newField: FormField = {
          ...action.payload,
          id: Date.now().toString(),
          order: state.currentForm.fields.length,
        };
        state.currentForm.fields.push(newField);
        state.currentForm.updatedAt = new Date().toISOString();
      }
    },

    updateField: (state, action: PayloadAction<{ id: string; field: Partial<FormField> }>) => {
      if (state.currentForm) {
        const fieldIndex = state.currentForm.fields.findIndex(
          field => field.id === action.payload.id
        );
        if (fieldIndex !== -1) {
          state.currentForm.fields[fieldIndex] = {
            ...state.currentForm.fields[fieldIndex],
            ...action.payload.field,
          };
          state.currentForm.updatedAt = new Date().toISOString();
        }
      }
    },

    deleteField: (state, action: PayloadAction<string>) => {
      if (state.currentForm) {
        state.currentForm.fields = state.currentForm.fields.filter(
          field => field.id !== action.payload
        );
        // Reorder remaining fields
        state.currentForm.fields.forEach((field, index) => {
          field.order = index;
        });
        state.currentForm.updatedAt = new Date().toISOString();
      }
    },

    reorderFields: (state, action: PayloadAction<{ fromIndex: number; toIndex: number }>) => {
      if (state.currentForm) {
        const { fromIndex, toIndex } = action.payload;
        const fields = [...state.currentForm.fields];
        const [movedField] = fields.splice(fromIndex, 1);
        fields.splice(toIndex, 0, movedField);
        
        // Update order
        fields.forEach((field, index) => {
          field.order = index;
        });
        
        state.currentForm.fields = fields;
        state.currentForm.updatedAt = new Date().toISOString();
      }
    },

    // Preview management
    setPreviewMode: (state, action: PayloadAction<boolean>) => {
      state.isPreviewMode = action.payload;
      if (action.payload) {
        // Initialize preview values with default values
        const previewValues: FormValues = {};
        if (state.currentForm) {
          state.currentForm.fields.forEach(field => {
            if (field.defaultValue !== undefined) {
              previewValues[field.id] = field.defaultValue;
            }
          });
        }
        state.previewValues = previewValues;
      }
    },

    updatePreviewValue: (state, action: PayloadAction<{ fieldId: string; value: any }>) => {
      state.previewValues[action.payload.fieldId] = action.payload.value;
    },

    clearPreviewValues: (state) => {
      state.previewValues = {};
    },
  },
});

export const {
  createNewForm,
  loadForm,
  saveForm,
  loadSavedForms,
  deleteForm,
  addField,
  updateField,
  deleteField,
  reorderFields,
  setPreviewMode,
  updatePreviewValue,
  clearPreviewValues,
} = formSlice.actions;

export default formSlice.reducer;
