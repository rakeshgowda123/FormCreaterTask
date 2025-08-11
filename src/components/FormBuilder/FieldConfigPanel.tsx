import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  TextField,
  FormControlLabel,
  Switch,
  Button,
  Divider,
  Chip,
  IconButton,
  Alert,
  Select,
  MenuItem,
  FormControl,
  InputLabel
} from '@mui/material';
import { 
  Add as AddIcon, 
  Delete as DeleteIcon,
  Save as SaveIcon 
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { updateField } from '../../store/formBuilderSlice';
import { FormField, ValidationRule, SelectOption } from '../../types/form';

const ConfigSection = styled(Box)(({ theme }) => ({
  marginBottom: '1.5rem',
  '&:last-child': {
    marginBottom: 0,
  },
}));

const ValidationRuleBox = styled(Box)(({ theme }) => ({
  padding: '12px',
  border: '1px solid var(--builder-border)',
  borderRadius: '8px',
  marginBottom: '8px',
  backgroundColor: 'var(--builder-accent)',
}));

interface FieldConfigPanelProps {
  selectedFieldId: string | null;
  onFieldDeselect: () => void;
}

const FieldConfigPanel: React.FC<FieldConfigPanelProps> = ({ selectedFieldId, onFieldDeselect }) => {
  const dispatch = useDispatch();
  const { currentForm } = useSelector((state: RootState) => state.formBuilder);
  
  const selectedField = currentForm?.fields.find(f => f.id === selectedFieldId);
  
  const [localField, setLocalField] = useState<FormField | null>(null);

  useEffect(() => {
    setLocalField(selectedField || null);
  }, [selectedField]);

  const handleUpdateField = (updates: Partial<FormField>) => {
    if (selectedFieldId && localField) {
      const updatedField = { ...localField, ...updates };
      setLocalField(updatedField);
      dispatch(updateField({ fieldId: selectedFieldId, updates }));
    }
  };

  const handleAddValidationRule = () => {
    if (!localField) return;
    
    const newRule: ValidationRule = {
      id: Date.now().toString(),
      type: 'required',
      message: `${localField.label} is required`,
    };

    const updatedRules = [...localField.validationRules, newRule];
    handleUpdateField({ validationRules: updatedRules });
  };

  const handleUpdateValidationRule = (ruleId: string, updates: Partial<ValidationRule>) => {
    if (!localField) return;

    const updatedRules = localField.validationRules.map(rule =>
      rule.id === ruleId ? { ...rule, ...updates } : rule
    );
    handleUpdateField({ validationRules: updatedRules });
  };

  const handleDeleteValidationRule = (ruleId: string) => {
    if (!localField) return;

    const updatedRules = localField.validationRules.filter(rule => rule.id !== ruleId);
    handleUpdateField({ validationRules: updatedRules });
  };

  const handleAddOption = () => {
    if (!localField) return;

    const newOption: SelectOption = {
      label: `Option ${(localField.options?.length || 0) + 1}`,
      value: `option${(localField.options?.length || 0) + 1}`,
    };

    const updatedOptions = [...(localField.options || []), newOption];
    handleUpdateField({ options: updatedOptions });
  };

  const handleUpdateOption = (index: number, option: SelectOption) => {
    if (!localField || !localField.options) return;

    const updatedOptions = localField.options.map((opt, i) => 
      i === index ? option : opt
    );
    handleUpdateField({ options: updatedOptions });
  };

  const handleDeleteOption = (index: number) => {
    if (!localField || !localField.options) return;

    const updatedOptions = localField.options.filter((_, i) => i !== index);
    handleUpdateField({ options: updatedOptions });
  };

  const handleUpdateDerivedLogic = (updates: any) => {
    if (!localField) return;

    const updatedLogic = { ...localField.derivedLogic, ...updates };
    handleUpdateField({ derivedLogic: updatedLogic });
  };

  if (!localField) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="h6" gutterBottom>
          Field Configuration
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Select a field from the canvas to configure its properties
        </Typography>
      </Box>
    );
  }

  const availableParentFields = currentForm?.fields.filter(f => 
    f.id !== localField.id && !f.isDerived
  ) || [];

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Field Settings
        </Typography>
        <Button onClick={onFieldDeselect} size="small">
          Close
        </Button>
      </Box>

      <ConfigSection>
        <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600 }}>
          Basic Properties
        </Typography>
        
        <TextField
          label="Field Label"
          value={localField.label}
          onChange={(e) => handleUpdateField({ label: e.target.value })}
          fullWidth
          size="small"
          sx={{ mb: 2 }}
        />

        <TextField
          label="Placeholder"
          value={localField.placeholder || ''}
          onChange={(e) => handleUpdateField({ placeholder: e.target.value })}
          fullWidth
          size="small"
          sx={{ mb: 2 }}
        />

        <FormControlLabel
          control={
            <Switch
              checked={localField.required}
              onChange={(e) => handleUpdateField({ required: e.target.checked })}
            />
          }
          label="Required Field"
        />
      </ConfigSection>

      {/* Options for select, radio, checkbox */}
      {(localField.type === 'select' || localField.type === 'radio' || localField.type === 'checkbox') && (
        <ConfigSection>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
              Options
            </Typography>
            <Button
              startIcon={<AddIcon />}
              onClick={handleAddOption}
              size="small"
              variant="outlined"
            >
              Add Option
            </Button>
          </Box>

          {localField.options?.map((option, index) => (
            <Box key={index} sx={{ display: 'flex', gap: 1, mb: 1 }}>
              <TextField
                label="Label"
                value={option.label}
                onChange={(e) => handleUpdateOption(index, { ...option, label: e.target.value })}
                size="small"
                sx={{ flex: 1 }}
              />
              <TextField
                label="Value"
                value={option.value}
                onChange={(e) => handleUpdateOption(index, { ...option, value: e.target.value })}
                size="small"
                sx={{ flex: 1 }}
              />
              <IconButton
                onClick={() => handleDeleteOption(index)}
                size="small"
                color="error"
              >
                <DeleteIcon />
              </IconButton>
            </Box>
          ))}
        </ConfigSection>
      )}

      {/* Derived Field Configuration */}
      {localField.isDerived && (
        <ConfigSection>
          <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600 }}>
            Derived Field Logic
          </Typography>

          <Alert severity="info" sx={{ mb: 2, fontSize: '0.875rem' }}>
            This field's value will be calculated automatically based on other fields
          </Alert>

          <FormControl fullWidth size="small" sx={{ mb: 2 }}>
            <InputLabel>Logic Type</InputLabel>
            <Select
              value={localField.derivedLogic?.type || 'calculation'}
              onChange={(e) => handleUpdateDerivedLogic({ type: e.target.value })}
              label="Logic Type"
            >
              <MenuItem value="calculation">Mathematical Calculation</MenuItem>
              <MenuItem value="concatenation">Text Concatenation</MenuItem>
              <MenuItem value="conditional">Conditional Logic</MenuItem>
            </Select>
          </FormControl>

          <TextField
            label="Formula/Logic"
            value={localField.derivedLogic?.formula || ''}
            onChange={(e) => handleUpdateDerivedLogic({ formula: e.target.value })}
            fullWidth
            size="small"
            multiline
            rows={2}
            placeholder="e.g., field1 + field2 or age calculation"
            sx={{ mb: 2 }}
          />

          <Typography variant="caption" color="text.secondary">
            Available parent fields: {availableParentFields.map(f => f.label).join(', ')}
          </Typography>
        </ConfigSection>
      )}

      {/* Validation Rules */}
      {!localField.isDerived && (
        <ConfigSection>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
              Validation Rules
            </Typography>
            <Button
              startIcon={<AddIcon />}
              onClick={handleAddValidationRule}
              size="small"
              variant="outlined"
            >
              Add Rule
            </Button>
          </Box>

          {localField.validationRules.map((rule) => (
            <ValidationRuleBox key={rule.id}>
              <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                <FormControl size="small" sx={{ minWidth: 120 }}>
                  <Select
                    value={rule.type}
                    onChange={(e) => handleUpdateValidationRule(rule.id, { type: e.target.value as any })}
                  >
                    <MenuItem value="required">Required</MenuItem>
                    <MenuItem value="minLength">Min Length</MenuItem>
                    <MenuItem value="maxLength">Max Length</MenuItem>
                    <MenuItem value="email">Email Format</MenuItem>
                    <MenuItem value="customPassword">Password</MenuItem>
                  </Select>
                </FormControl>

                {(rule.type === 'minLength' || rule.type === 'maxLength') && (
                  <TextField
                    label="Value"
                    type="number"
                    value={rule.value || ''}
                    onChange={(e) => handleUpdateValidationRule(rule.id, { value: parseInt(e.target.value) })}
                    size="small"
                    sx={{ width: 80 }}
                  />
                )}

                <IconButton
                  onClick={() => handleDeleteValidationRule(rule.id)}
                  size="small"
                  color="error"
                >
                  <DeleteIcon />
                </IconButton>
              </Box>

              <TextField
                label="Error Message"
                value={rule.message}
                onChange={(e) => handleUpdateValidationRule(rule.id, { message: e.target.value })}
                fullWidth
                size="small"
              />
            </ValidationRuleBox>
          ))}
        </ConfigSection>
      )}
    </Box>
  );
};

export default FieldConfigPanel;