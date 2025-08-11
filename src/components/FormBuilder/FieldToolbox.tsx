import React from 'react';
import { 
  Box, 
  Typography, 
  List, 
  ListItem, 
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider
} from '@mui/material';
import {
  TextFields as TextIcon,
  Numbers as NumberIcon,
  Subject as TextareaIcon,
  ArrowDropDown as SelectIcon,
  RadioButtonChecked as RadioIcon,
  CheckBox as CheckboxIcon,
  DateRange as DateIcon,
  Functions as DerivedIcon
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { useDispatch } from 'react-redux';
import { addField } from '../../store/formBuilderSlice';
import { FieldType } from '../../types/form';

const FieldButton = styled(ListItemButton)(({ theme }) => ({
  borderRadius: '12px',
  marginBottom: '8px',
  border: '1px solid var(--builder-border)',
  transition: 'var(--transition-smooth)',
  '&:hover': {
    backgroundColor: 'var(--builder-accent)',
    borderColor: 'var(--builder-primary)',
    transform: 'translateX(4px)',
  },
}));

const FieldToolbox: React.FC = () => {
  const dispatch = useDispatch();

  const fieldTypes = [
    { type: 'text' as FieldType, label: 'Text Input', icon: <TextIcon />, description: 'Single line text' },
    { type: 'number' as FieldType, label: 'Number Input', icon: <NumberIcon />, description: 'Numeric values' },
    { type: 'textarea' as FieldType, label: 'Text Area', icon: <TextareaIcon />, description: 'Multi-line text' },
    { type: 'select' as FieldType, label: 'Dropdown', icon: <SelectIcon />, description: 'Select from options' },
    { type: 'radio' as FieldType, label: 'Radio Buttons', icon: <RadioIcon />, description: 'Single choice' },
    { type: 'checkbox' as FieldType, label: 'Checkboxes', icon: <CheckboxIcon />, description: 'Multiple choices' },
    { type: 'date' as FieldType, label: 'Date Picker', icon: <DateIcon />, description: 'Date selection' },
  ];

  const handleAddField = (type: FieldType) => {
    const baseField = {
      type,
      label: `New ${type.charAt(0).toUpperCase() + type.slice(1)} Field`,
      required: false,
      validationRules: [],
      ...(type === 'select' || type === 'radio' ? { options: [{ label: 'Option 1', value: 'option1' }] } : {}),
      ...(type === 'checkbox' ? { options: [{ label: 'Option 1', value: 'option1' }], multiple: true } : {}),
    };

    dispatch(addField(baseField));
  };

  const handleAddDerivedField = () => {
    const derivedField = {
      type: 'text' as FieldType,
      label: 'New Derived Field',
      required: false,
      validationRules: [],
      isDerived: true,
      derivedLogic: {
        parentFields: [],
        formula: '',
        type: 'calculation' as const,
      },
    };

    dispatch(addField(derivedField));
  };

  return (
    <Box>
      <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600, color: 'text.secondary' }}>
        Basic Fields
      </Typography>
      
      <List dense>
        {fieldTypes.map((field) => (
          <ListItem key={field.type} disablePadding>
            <FieldButton
              onClick={() => handleAddField(field.type)}
              sx={{ width: '100%' }}
            >
              <ListItemIcon sx={{ color: 'var(--builder-primary)', minWidth: 40 }}>
                {field.icon}
              </ListItemIcon>
              <ListItemText 
                primary={field.label}
                secondary={field.description}
                primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 500 }}
                secondaryTypographyProps={{ fontSize: '0.75rem' }}
              />
            </FieldButton>
          </ListItem>
        ))}
      </List>

      <Divider sx={{ my: 2 }} />

      <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600, color: 'text.secondary' }}>
        Advanced Fields
      </Typography>

      <List dense>
        <ListItem disablePadding>
          <FieldButton
            onClick={handleAddDerivedField}
            sx={{ width: '100%' }}
          >
            <ListItemIcon sx={{ color: 'var(--builder-primary)', minWidth: 40 }}>
              <DerivedIcon />
            </ListItemIcon>
            <ListItemText 
              primary="Derived Field"
              secondary="Auto-calculated value"
              primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 500 }}
              secondaryTypographyProps={{ fontSize: '0.75rem' }}
            />
          </FieldButton>
        </ListItem>
      </List>
    </Box>
  );
};

export default FieldToolbox;