import React, { useEffect } from 'react';
import { 
  Container, 
  Grid, 
  Paper, 
  Typography, 
  Box, 
  Button,
  IconButton,
  Fab
} from '@mui/material';
import { Add as AddIcon, Save as SaveIcon, Preview as PreviewIcon } from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState } from '../store';
import { createNewForm } from '../store/formBuilderSlice';
import FieldToolbox from '../components/FormBuilder/FieldToolbox';
import FormCanvas from '../components/FormBuilder/FormCanvas';
import FieldConfigPanel from '../components/FormBuilder/FieldConfigPanel';
import SaveFormDialog from '../components/FormBuilder/SaveFormDialog';

const BuilderContainer = styled(Container)(({ theme }) => ({
  paddingTop: '2rem',
  paddingBottom: '2rem',
  minHeight: 'calc(100vh - 72px)',
}));

const ToolboxPanel = styled(Paper)(({ theme }) => ({
  padding: '1.5rem',
  height: 'fit-content',
  background: 'var(--gradient-surface)',
  border: '1px solid var(--builder-border)',
  borderRadius: '16px',
  boxShadow: 'var(--shadow-card)',
}));

const CanvasPanel = styled(Paper)(({ theme }) => ({
  padding: '2rem',
  minHeight: '600px',
  background: 'white',
  border: '1px solid var(--builder-border)',
  borderRadius: '16px',
  boxShadow: 'var(--shadow-form)',
  position: 'relative',
}));

const ConfigPanel = styled(Paper)(({ theme }) => ({
  padding: '1.5rem',
  height: 'fit-content',
  maxHeight: '80vh',
  overflow: 'auto',
  background: 'var(--gradient-surface)',
  border: '1px solid var(--builder-border)',
  borderRadius: '16px',
  boxShadow: 'var(--shadow-card)',
}));

const ActionFab = styled(Fab)(({ theme }) => ({
  position: 'fixed',
  bottom: '2rem',
  right: '2rem',
  background: 'var(--gradient-primary)',
  color: 'white',
  boxShadow: 'var(--shadow-button)',
  '&:hover': {
    background: 'var(--gradient-primary)',
    transform: 'scale(1.05)',
  },
}));

const FormBuilder: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentForm } = useSelector((state: RootState) => state.formBuilder);
  const [selectedFieldId, setSelectedFieldId] = React.useState<string | null>(null);
  const [saveDialogOpen, setSaveDialogOpen] = React.useState(false);

  useEffect(() => {
    if (!currentForm) {
      dispatch(createNewForm());
    }
  }, [dispatch, currentForm]);

  const handlePreview = () => {
    navigate('/preview');
  };

  const handleSave = () => {
    setSaveDialogOpen(true);
  };

  if (!currentForm) {
    return (
      <BuilderContainer>
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <Typography variant="h6" color="text.secondary">
            Loading form builder...
          </Typography>
        </Box>
      </BuilderContainer>
    );
  }

  return (
    <BuilderContainer maxWidth="xl">
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ 
          fontWeight: 700, 
          background: 'var(--gradient-primary)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          Form Builder
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Create dynamic forms with custom fields and validations
        </Typography>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '300px 1fr 300px' }, gap: 3 }}>
        {/* Field Toolbox */}
        <ToolboxPanel>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
            Field Types
          </Typography>
          <FieldToolbox />
        </ToolboxPanel>

        {/* Form Canvas */}
        <CanvasPanel>
          <FormCanvas 
            selectedFieldId={selectedFieldId}
            onFieldSelect={setSelectedFieldId}
          />
        </CanvasPanel>

        {/* Configuration Panel */}
        <ConfigPanel>
          <FieldConfigPanel 
            selectedFieldId={selectedFieldId}
            onFieldDeselect={() => setSelectedFieldId(null)}
          />
        </ConfigPanel>
      </Box>

      {/* Action Buttons */}
      <ActionFab onClick={handleSave} sx={{ right: '6rem' }}>
        <SaveIcon />
      </ActionFab>
      
      <ActionFab onClick={handlePreview}>
        <PreviewIcon />
      </ActionFab>

      {/* Save Dialog */}
      <SaveFormDialog
        open={saveDialogOpen}
        onClose={() => setSaveDialogOpen(false)}
      />
    </BuilderContainer>
  );
};

export default FormBuilder;