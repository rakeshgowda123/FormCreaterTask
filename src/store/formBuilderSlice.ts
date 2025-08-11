import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { FormSchema, FormField, FormBuilderState } from '../types/form';
import { v4 as uuidv4 } from 'uuid';

const initialState: FormBuilderState = {
  currentForm: null,
  savedForms: [],
  isLoading: false,
  error: null,
};

// Load saved forms from localStorage
const loadSavedForms = (): FormSchema[] => {
  try {
    const saved = localStorage.getItem('formBuilder_savedForms');
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error('Error loading saved forms:', error);
    return [];
  }
};

// Save forms to localStorage
const saveForms = (forms: FormSchema[]) => {
  try {
    localStorage.setItem('formBuilder_savedForms', JSON.stringify(forms));
  } catch (error) {
    console.error('Error saving forms:', error);
  }
};

const formBuilderSlice = createSlice({
  name: 'formBuilder',
  initialState: {
    ...initialState,
    savedForms: loadSavedForms(),
  },
  reducers: {
    createNewForm: (state) => {
      state.currentForm = {
        id: uuidv4(),
        name: 'Untitled Form',
        description: '',
        fields: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    },

    updateFormInfo: (state, action: PayloadAction<{ name: string; description?: string }>) => {
      if (state.currentForm) {
        state.currentForm.name = action.payload.name;
        if (action.payload.description !== undefined) {
          state.currentForm.description = action.payload.description;
        }
        state.currentForm.updatedAt = new Date().toISOString();
      }
    },

    addField: (state, action: PayloadAction<Omit<FormField, 'id' | 'order'>>) => {
      if (state.currentForm) {
        const newField: FormField = {
          ...action.payload,
          id: uuidv4(),
          order: state.currentForm.fields.length,
        };
        state.currentForm.fields.push(newField);
        state.currentForm.updatedAt = new Date().toISOString();
      }
    },

    updateField: (state, action: PayloadAction<{ fieldId: string; updates: Partial<FormField> }>) => {
      if (state.currentForm) {
        const fieldIndex = state.currentForm.fields.findIndex(f => f.id === action.payload.fieldId);
        if (fieldIndex !== -1) {
          state.currentForm.fields[fieldIndex] = {
            ...state.currentForm.fields[fieldIndex],
            ...action.payload.updates,
          };
          state.currentForm.updatedAt = new Date().toISOString();
        }
      }
    },

    deleteField: (state, action: PayloadAction<string>) => {
      if (state.currentForm) {
        state.currentForm.fields = state.currentForm.fields.filter(f => f.id !== action.payload);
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
        
        // Update order property
        fields.forEach((field, index) => {
          field.order = index;
        });
        
        state.currentForm.fields = fields;
        state.currentForm.updatedAt = new Date().toISOString();
      }
    },

    saveForm: (state, action: PayloadAction<{ name: string }>) => {
      if (state.currentForm) {
        const formToSave = {
          ...state.currentForm,
          name: action.payload.name,
          updatedAt: new Date().toISOString(),
        };
        
        const existingIndex = state.savedForms.findIndex(f => f.id === formToSave.id);
        if (existingIndex !== -1) {
          state.savedForms[existingIndex] = formToSave;
        } else {
          state.savedForms.push(formToSave);
        }
        
        saveForms(state.savedForms);
        state.currentForm = formToSave;
      }
    },

    loadForm: (state, action: PayloadAction<string>) => {
      const form = state.savedForms.find(f => f.id === action.payload);
      if (form) {
        state.currentForm = { ...form };
      }
    },

    deleteForm: (state, action: PayloadAction<string>) => {
      state.savedForms = state.savedForms.filter(f => f.id !== action.payload);
      saveForms(state.savedForms);
      
      if (state.currentForm?.id === action.payload) {
        state.currentForm = null;
      }
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  createNewForm,
  updateFormInfo,
  addField,
  updateField,
  deleteField,
  reorderFields,
  saveForm,
  loadForm,
  deleteForm,
  setLoading,
  setError,
} = formBuilderSlice.actions;

export default formBuilderSlice.reducer;