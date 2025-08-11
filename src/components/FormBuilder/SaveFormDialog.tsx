import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { saveForm } from '../../store/formBuilderSlice';
import { useNavigate } from 'react-router-dom';

interface SaveFormDialogProps {
  open: boolean;
  onClose: () => void;
}

const SaveFormDialog: React.FC<SaveFormDialogProps> = ({ open, onClose }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentForm } = useSelector((state: RootState) => state.formBuilder);
  
  const [formName, setFormName] = useState(currentForm?.name || '');
  const [description, setDescription] = useState(currentForm?.description || '');

  const handleSave = () => {
    if (!formName.trim()) return;

    dispatch(saveForm({ name: formName.trim() }));
    onClose();
    
    // Show success message and optionally navigate
    setTimeout(() => {
      if (window.confirm('Form saved successfully! Would you like to view all your forms?')) {
        navigate('/myforms');
      }
    }, 100);
  };

  const handleClose = () => {
    setFormName(currentForm?.name || '');
    setDescription(currentForm?.description || '');
    onClose();
  };

  return (
    <Dialog 
      open={open} 
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '16px',
          p: 1
        }
      }}
    >
      <DialogTitle sx={{ fontWeight: 600, fontSize: '1.25rem' }}>
        Save Form
      </DialogTitle>
      
      <DialogContent>
        <Box sx={{ pt: 1 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Give your form a name and description to save it for later use.
          </Typography>

          <TextField
            label="Form Name"
            value={formName}
            onChange={(e) => setFormName(e.target.value)}
            fullWidth
            required
            error={!formName.trim()}
            helperText={!formName.trim() ? 'Form name is required' : ''}
            sx={{ mb: 2 }}
          />

          <TextField
            label="Description (Optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            fullWidth
            multiline
            rows={3}
            placeholder="Describe what this form is for..."
          />

          {currentForm && (
            <Box sx={{ mt: 2, p: 2, backgroundColor: 'var(--builder-accent)', borderRadius: '8px' }}>
              <Typography variant="caption" color="text.secondary">
                Form Details:
              </Typography>
              <Typography variant="body2">
                • {currentForm.fields.length} field{currentForm.fields.length !== 1 ? 's' : ''}
              </Typography>
              <Typography variant="body2">
                • {currentForm.fields.filter(f => f.required).length} required field{currentForm.fields.filter(f => f.required).length !== 1 ? 's' : ''}
              </Typography>
              <Typography variant="body2">
                • {currentForm.fields.filter(f => f.isDerived).length} derived field{currentForm.fields.filter(f => f.isDerived).length !== 1 ? 's' : ''}
              </Typography>
            </Box>
          )}
        </Box>
      </DialogContent>
      
      <DialogActions sx={{ p: 3, pt: 1 }}>
        <Button onClick={handleClose} variant="outlined">
          Cancel
        </Button>
        <Button 
          onClick={handleSave}
          variant="contained"
          disabled={!formName.trim()}
          sx={{ 
            background: 'var(--gradient-primary)',
            '&:hover': { background: 'var(--gradient-primary)' }
          }}
        >
          Save Form
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default SaveFormDialog;