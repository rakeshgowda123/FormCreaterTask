import React from 'react';
import { 
  Box, 
  Typography, 
  Paper,
  IconButton,
  Chip,
  Alert
} from '@mui/material';
import {
  DragIndicator as DragIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Functions as DerivedIcon
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { deleteField, reorderFields } from '../../store/formBuilderSlice';
import { FormField } from '../../types/form';

const CanvasArea = styled(Box)(({ theme }) => ({
  minHeight: '500px',
  position: 'relative',
}));

const FieldItem = styled(Paper)<{ selected?: boolean }>(({ theme, selected }) => ({
  padding: '1rem',
  marginBottom: '1rem',
  border: selected ? '2px solid var(--builder-primary)' : '1px solid var(--builder-border)',
  borderRadius: '12px',
  backgroundColor: selected ? 'var(--builder-accent)' : 'white',
  cursor: 'pointer',
  transition: 'var(--transition-smooth)',
  position: 'relative',
  '&:hover': {
    borderColor: 'var(--builder-primary)',
    boxShadow: 'var(--shadow-card)',
  },
}));

const FieldHeader = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: '0.5rem',
}));

const FieldActions = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
}));

const EmptyState = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  height: '400px',
  textAlign: 'center',
  border: '2px dashed var(--builder-border)',
  borderRadius: '16px',
  color: 'text.secondary',
}));

interface FormCanvasProps {
  selectedFieldId: string | null;
  onFieldSelect: (fieldId: string) => void;
}

const FormCanvas: React.FC<FormCanvasProps> = ({ selectedFieldId, onFieldSelect }) => {
  const dispatch = useDispatch();
  const { currentForm } = useSelector((state: RootState) => state.formBuilder);

  const handleDeleteField = (fieldId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    if (window.confirm('Are you sure you want to delete this field?')) {
      dispatch(deleteField(fieldId));
    }
  };

  const handleFieldClick = (fieldId: string) => {
    onFieldSelect(fieldId);
  };

  const renderFieldPreview = (field: FormField) => {
    const baseProps = {
      placeholder: field.placeholder || `Enter ${field.label.toLowerCase()}...`,
      disabled: true,
      style: { 
        width: '100%',
        padding: '8px 12px',
        border: '1px solid #e0e0e0',
        borderRadius: '4px',
        fontSize: '14px',
        backgroundColor: '#f9f9f9'
      }
    };

    switch (field.type) {
      case 'text':
        return <input type="text" {...baseProps} />;
      case 'number':
        return <input type="number" {...baseProps} />;
      case 'textarea':
        return <textarea rows={3} {...baseProps} />;
      case 'select':
        return (
          <select {...baseProps}>
            <option>Select an option...</option>
            {field.options?.map((option, index) => (
              <option key={index} value={option.value}>{option.label}</option>
            ))}
          </select>
        );
      case 'radio':
        return (
          <Box>
            {field.options?.map((option, index) => (
              <Box key={index} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <input type="radio" disabled style={{ marginRight: '8px' }} />
                <Typography variant="body2">{option.label}</Typography>
              </Box>
            ))}
          </Box>
        );
      case 'checkbox':
        return (
          <Box>
            {field.options?.map((option, index) => (
              <Box key={index} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <input type="checkbox" disabled style={{ marginRight: '8px' }} />
                <Typography variant="body2">{option.label}</Typography>
              </Box>
            ))}
          </Box>
        );
      case 'date':
        return <input type="date" {...baseProps} />;
      default:
        return <input type="text" {...baseProps} />;
    }
  };

  if (!currentForm) {
    return null;
  }

  const sortedFields = [...currentForm.fields].sort((a, b) => a.order - b.order);

  return (
    <CanvasArea>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
          {currentForm.name}
        </Typography>
        {currentForm.description && (
          <Typography variant="body2" color="text.secondary">
            {currentForm.description}
          </Typography>
        )}
      </Box>

      {sortedFields.length === 0 ? (
        <EmptyState>
          <Typography variant="h6" gutterBottom>
            Start Building Your Form
          </Typography>
          <Typography variant="body2">
            Add fields from the toolbox on the left to get started
          </Typography>
        </EmptyState>
      ) : (
        <Box>
          {sortedFields.map((field) => (
            <FieldItem
              key={field.id}
              selected={selectedFieldId === field.id}
              onClick={() => handleFieldClick(field.id)}
            >
              <FieldHeader>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <DragIcon sx={{ color: 'text.secondary', cursor: 'grab' }} />
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    {field.label}
                  </Typography>
                  {field.required && (
                    <Chip label="Required" size="small" color="error" />
                  )}
                  {field.isDerived && (
                    <Chip 
                      icon={<DerivedIcon />} 
                      label="Derived" 
                      size="small" 
                      sx={{ 
                        backgroundColor: 'var(--builder-secondary)',
                        color: 'var(--builder-primary)'
                      }} 
                    />
                  )}
                </Box>

                <FieldActions>
                  <IconButton 
                    size="small" 
                    onClick={(e) => {
                      e.stopPropagation();
                      onFieldSelect(field.id);
                    }}
                    sx={{ color: 'var(--builder-primary)' }}
                  >
                    <EditIcon fontSize="small" />
                  </IconButton>
                  <IconButton 
                    size="small" 
                    onClick={(e) => handleDeleteField(field.id, e)}
                    sx={{ color: 'var(--destructive)' }}
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </FieldActions>
              </FieldHeader>

              <Box sx={{ mt: 2 }}>
                {field.isDerived ? (
                  <Alert severity="info" sx={{ fontSize: '0.875rem' }}>
                    This field value will be calculated automatically
                  </Alert>
                ) : (
                  renderFieldPreview(field)
                )}
              </Box>

              {field.validationRules.length > 0 && (
                <Box sx={{ mt: 1 }}>
                  <Typography variant="caption" color="text.secondary">
                    Validations: {field.validationRules.map(rule => rule.type).join(', ')}
                  </Typography>
                </Box>
              )}
            </FieldItem>
          ))}
        </Box>
      )}
    </CanvasArea>
  );
};

export default FormCanvas;