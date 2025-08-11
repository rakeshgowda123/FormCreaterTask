import React, { useEffect } from 'react';
import { 
  Box, 
  TextField,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
  Select,
  MenuItem,
  Button,
  Typography,
  Alert,
  FormHelperText
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { updateFormData, setValidationErrors, setSubmitting } from '../../store/previewSlice';
import { FormSchema, FormField } from '../../types/form';
import { useFormValidation } from '../../hooks/useFormValidation';
import { useDerivedFields } from '../../hooks/useDerivedFields';

const FormContainer = styled(Box)(({ theme }) => ({
  maxWidth: '100%',
}));

const FieldContainer = styled(Box)(({ theme }) => ({
  marginBottom: '2rem',
}));

const SubmitButton = styled(Button)(({ theme }) => ({
  background: 'var(--gradient-primary)',
  color: 'white',
  padding: '12px 32px',
  borderRadius: '12px',
  fontSize: '1rem',
  fontWeight: 600,
  boxShadow: 'var(--shadow-button)',
  '&:hover': {
    background: 'var(--gradient-primary)',
    transform: 'translateY(-2px)',
  },
  '&:disabled': {
    background: 'var(--muted)',
    color: 'var(--muted-foreground)',
    transform: 'none',
  },
}));

interface FormRendererProps {
  form: FormSchema;
}

const FormRenderer: React.FC<FormRendererProps> = ({ form }) => {
  const dispatch = useDispatch();
  const { formData, validationErrors, isSubmitting } = useSelector((state: RootState) => state.preview);
  
  const { validationErrors: currentValidationErrors, isFormValid } = useFormValidation(form.fields, formData);
  const derivedValues = useDerivedFields(form.fields, formData);

  // Update validation errors when they change
  useEffect(() => {
    dispatch(setValidationErrors(currentValidationErrors));
  }, [currentValidationErrors, dispatch]);

  // Update form data with derived values
  useEffect(() => {
    Object.entries(derivedValues).forEach(([fieldId, value]) => {
      if (formData[fieldId] !== value) {
        dispatch(updateFormData({ fieldId, value }));
      }
    });
  }, [derivedValues, formData, dispatch]);

  const handleFieldChange = (fieldId: string, value: any) => {
    dispatch(updateFormData({ fieldId, value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isFormValid) {
      return;
    }

    dispatch(setSubmitting(true));
    
    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      alert('Form submitted successfully!\n\nData:\n' + JSON.stringify(formData, null, 2));
    } catch (error) {
      alert('Error submitting form');
    } finally {
      dispatch(setSubmitting(false));
    }
  };

  const getFieldError = (fieldId: string) => {
    return validationErrors.find(error => error.fieldId === fieldId)?.message;
  };

  const renderField = (field: FormField) => {
    const value = formData[field.id] || '';
    const error = getFieldError(field.id);
    const hasError = !!error;

    const commonProps = {
      error: hasError,
      helperText: error,
      fullWidth: true,
      disabled: field.isDerived || isSubmitting,
      required: field.required,
    };

    switch (field.type) {
      case 'text':
        return (
          <TextField
            {...commonProps}
            label={field.label}
            placeholder={field.placeholder}
            value={value}
            onChange={(e) => handleFieldChange(field.id, e.target.value)}
          />
        );

      case 'number':
        return (
          <TextField
            {...commonProps}
            type="number"
            label={field.label}
            placeholder={field.placeholder}
            value={value}
            onChange={(e) => handleFieldChange(field.id, parseFloat(e.target.value) || '')}
          />
        );

      case 'textarea':
        return (
          <TextField
            {...commonProps}
            label={field.label}
            placeholder={field.placeholder}
            multiline
            rows={4}
            value={value}
            onChange={(e) => handleFieldChange(field.id, e.target.value)}
          />
        );

      case 'select':
        return (
          <FormControl {...commonProps}>
            <FormLabel>{field.label}</FormLabel>
            <Select
              value={value}
              onChange={(e) => handleFieldChange(field.id, e.target.value)}
              displayEmpty
            >
              <MenuItem value="">
                <em>Select an option</em>
              </MenuItem>
              {field.options?.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
            {hasError && <FormHelperText error>{error}</FormHelperText>}
          </FormControl>
        );

      case 'radio':
        return (
          <FormControl {...commonProps}>
            <FormLabel>{field.label}</FormLabel>
            <RadioGroup
              value={value}
              onChange={(e) => handleFieldChange(field.id, e.target.value)}
            >
              {field.options?.map((option) => (
                <FormControlLabel
                  key={option.value}
                  value={option.value}
                  control={<Radio />}
                  label={option.label}
                />
              ))}
            </RadioGroup>
            {hasError && <FormHelperText error>{error}</FormHelperText>}
          </FormControl>
        );

      case 'checkbox':
        const checkboxValues = Array.isArray(value) ? value : [];
        
        return (
          <FormControl {...commonProps}>
            <FormLabel>{field.label}</FormLabel>
            <Box>
              {field.options?.map((option) => (
                <FormControlLabel
                  key={option.value}
                  control={
                    <Checkbox
                      checked={checkboxValues.includes(option.value)}
                      onChange={(e) => {
                        const newValues = e.target.checked
                          ? [...checkboxValues, option.value]
                          : checkboxValues.filter(v => v !== option.value);
                        handleFieldChange(field.id, newValues);
                      }}
                    />
                  }
                  label={option.label}
                />
              ))}
            </Box>
            {hasError && <FormHelperText error>{error}</FormHelperText>}
          </FormControl>
        );

      case 'date':
        return (
          <TextField
            {...commonProps}
            type="date"
            label={field.label}
            value={value}
            onChange={(e) => handleFieldChange(field.id, e.target.value)}
            InputLabelProps={{ shrink: true }}
          />
        );

      default:
        return null;
    }
  };

  const sortedFields = [...form.fields].sort((a, b) => a.order - b.order);

  return (
    <FormContainer>
      <form onSubmit={handleSubmit}>
        {sortedFields.map((field) => (
          <FieldContainer key={field.id}>
            {field.isDerived && (
              <Alert severity="info" sx={{ mb: 1, fontSize: '0.875rem' }}>
                This field is calculated automatically: {derivedValues[field.id] || 'Calculating...'}
              </Alert>
            )}
            {renderField(field)}
          </FieldContainer>
        ))}

        <Box sx={{ mt: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            {validationErrors.length > 0 && (
              `Please fix ${validationErrors.length} error${validationErrors.length !== 1 ? 's' : ''} before submitting`
            )}
          </Typography>
          
          <SubmitButton
            type="submit"
            disabled={!isFormValid || isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Form'}
          </SubmitButton>
        </Box>
      </form>
    </FormContainer>
  );
};

export default FormRenderer;