import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PreviewState, FormData, FormValidationError } from '../types/form';

const initialState: PreviewState = {
  formData: {},
  validationErrors: [],
  isSubmitting: false,
};

const previewSlice = createSlice({
  name: 'preview',
  initialState,
  reducers: {
    updateFormData: (state, action: PayloadAction<{ fieldId: string; value: any }>) => {
      state.formData[action.payload.fieldId] = action.payload.value;
    },

    setFormData: (state, action: PayloadAction<FormData>) => {
      state.formData = action.payload;
    },

    setValidationErrors: (state, action: PayloadAction<FormValidationError[]>) => {
      state.validationErrors = action.payload;
    },

    addValidationError: (state, action: PayloadAction<FormValidationError>) => {
      const existingIndex = state.validationErrors.findIndex(
        error => error.fieldId === action.payload.fieldId
      );
      
      if (existingIndex !== -1) {
        state.validationErrors[existingIndex] = action.payload;
      } else {
        state.validationErrors.push(action.payload);
      }
    },

    removeValidationError: (state, action: PayloadAction<string>) => {
      state.validationErrors = state.validationErrors.filter(
        error => error.fieldId !== action.payload
      );
    },

    clearValidationErrors: (state) => {
      state.validationErrors = [];
    },

    setSubmitting: (state, action: PayloadAction<boolean>) => {
      state.isSubmitting = action.payload;
    },

    resetPreview: (state) => {
      state.formData = {};
      state.validationErrors = [];
      state.isSubmitting = false;
    },
  },
});

export const {
  updateFormData,
  setFormData,
  setValidationErrors,
  addValidationError,
  removeValidationError,
  clearValidationErrors,
  setSubmitting,
  resetPreview,
} = previewSlice.actions;

export default previewSlice.reducer;