import React, { useEffect } from 'react';
import { 
  Container, 
  Paper, 
  Typography, 
  Box, 
  Button,
  Alert,
  CircularProgress
} from '@mui/material';
import { Edit as EditIcon, ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState } from '../store';
import { resetPreview } from '../store/previewSlice';
import FormRenderer from '../components/FormPreview/FormRenderer';

const PreviewContainer = styled(Container)(({ theme }) => ({
  paddingTop: '2rem',
  paddingBottom: '2rem',
  minHeight: 'calc(100vh - 72px)',
}));

const FormPaper = styled(Paper)(({ theme }) => ({
  padding: '3rem',
  background: 'white',
  border: '1px solid var(--builder-border)',
  borderRadius: '20px',
  boxShadow: 'var(--shadow-form)',
  maxWidth: '800px',
  margin: '0 auto',
}));

const ActionBar = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '2rem',
  padding: '1rem 0',
}));

const FormPreview: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentForm } = useSelector((state: RootState) => state.formBuilder);
  const { isSubmitting } = useSelector((state: RootState) => state.preview);

  useEffect(() => {
    dispatch(resetPreview());
  }, [dispatch]);

  const handleEditForm = () => {
    navigate('/create');
  };

  const handleBack = () => {
    navigate('/myforms');
  };

  if (!currentForm) {
    return (
      <PreviewContainer>
        <FormPaper>
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Alert severity="info" sx={{ mb: 2 }}>
              No form to preview. Create a form first.
            </Alert>
            <Button 
              variant="contained" 
              onClick={() => navigate('/create')}
              sx={{ 
                background: 'var(--gradient-primary)',
                '&:hover': { background: 'var(--gradient-primary)' }
              }}
            >
              Create New Form
            </Button>
          </Box>
        </FormPaper>
      </PreviewContainer>
    );
  }

  return (
    <PreviewContainer maxWidth="lg">
      <ActionBar>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={handleBack}
          variant="outlined"
          sx={{ 
            borderColor: 'var(--builder-border)',
            color: 'var(--builder-primary)'
          }}
        >
          Back to Forms
        </Button>

        <Typography variant="h4" component="h1" sx={{ 
          fontWeight: 700,
          background: 'var(--gradient-primary)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          Form Preview
        </Typography>

        <Button
          startIcon={<EditIcon />}
          onClick={handleEditForm}
          variant="contained"
          sx={{ 
            background: 'var(--gradient-primary)',
            '&:hover': { background: 'var(--gradient-primary)' }
          }}
        >
          Edit Form
        </Button>
      </ActionBar>

      <FormPaper>
        <Box sx={{ mb: 3 }}>
          <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 600 }}>
            {currentForm.name}
          </Typography>
          {currentForm.description && (
            <Typography variant="body1" color="text.secondary" paragraph>
              {currentForm.description}
            </Typography>
          )}
        </Box>

        {isSubmitting ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <FormRenderer form={currentForm} />
        )}
      </FormPaper>
    </PreviewContainer>
  );
};

export default FormPreview;