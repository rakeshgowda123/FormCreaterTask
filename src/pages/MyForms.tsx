import React from 'react';
import { 
  Container, 
  Typography, 
  Box, 
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  IconButton,
  Chip,
  Alert
} from '@mui/material';
import { 
  Add as AddIcon,
  Preview as PreviewIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  DateRange as DateIcon
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState } from '../store';
import { loadForm, deleteForm, createNewForm } from '../store/formBuilderSlice';
import { format } from 'date-fns';

const FormsContainer = styled(Container)(({ theme }) => ({
  paddingTop: '2rem',
  paddingBottom: '2rem',
  minHeight: 'calc(100vh - 72px)',
}));

const HeaderBox = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '2rem',
}));

const FormCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  background: 'white',
  border: '1px solid var(--builder-border)',
  borderRadius: '16px',
  boxShadow: 'var(--shadow-card)',
  transition: 'var(--transition-smooth)',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: 'var(--shadow-form)',
  },
}));

const EmptyStateBox = styled(Box)(({ theme }) => ({
  textAlign: 'center',
  padding: '4rem 2rem',
  background: 'white',
  borderRadius: '20px',
  border: '2px dashed var(--builder-border)',
  margin: '2rem 0',
}));

const MyForms: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { savedForms } = useSelector((state: RootState) => state.formBuilder);

  const handleCreateNew = () => {
    dispatch(createNewForm());
    navigate('/create');
  };

  const handlePreviewForm = (formId: string) => {
    dispatch(loadForm(formId));
    navigate('/preview');
  };

  const handleEditForm = (formId: string) => {
    dispatch(loadForm(formId));
    navigate('/create');
  };

  const handleDeleteForm = (formId: string) => {
    if (window.confirm('Are you sure you want to delete this form?')) {
      dispatch(deleteForm(formId));
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'MMM dd, yyyy');
    } catch (error) {
      return 'Invalid date';
    }
  };

  return (
    <FormsContainer maxWidth="lg">
      <HeaderBox>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom sx={{ 
            fontWeight: 700,
            background: 'var(--gradient-primary)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            My Forms
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Manage and preview your saved forms
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleCreateNew}
          size="large"
          sx={{ 
            background: 'var(--gradient-primary)',
            borderRadius: '12px',
            padding: '12px 24px',
            fontSize: '1rem',
            fontWeight: 600,
            boxShadow: 'var(--shadow-button)',
            '&:hover': { 
              background: 'var(--gradient-primary)',
              transform: 'translateY(-2px)',
            }
          }}
        >
          Create New Form
        </Button>
      </HeaderBox>

      {savedForms.length === 0 ? (
        <EmptyStateBox>
          <Typography variant="h6" gutterBottom color="text.secondary">
            No forms created yet
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            Create your first form to get started with the form builder
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleCreateNew}
            size="large"
            sx={{ 
              background: 'var(--gradient-primary)',
              '&:hover': { background: 'var(--gradient-primary)' }
            }}
          >
            Create Your First Form
          </Button>
        </EmptyStateBox>
      ) : (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, gap: 3 }}>
          {savedForms.map((form) => (
            <FormCard key={form.id}>
              <CardContent sx={{ flexGrow: 1, p: 3 }}>
                <Typography variant="h6" component="h2" gutterBottom sx={{ fontWeight: 600 }}>
                  {form.name}
                </Typography>
                
                {form.description && (
                  <Typography variant="body2" color="text.secondary" paragraph>
                    {form.description}
                  </Typography>
                )}

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <DateIcon fontSize="small" color="action" />
                  <Typography variant="body2" color="text.secondary">
                    Created {formatDate(form.createdAt)}
                  </Typography>
                </Box>

                <Chip 
                  label={`${form.fields.length} field${form.fields.length !== 1 ? 's' : ''}`}
                  size="small"
                  sx={{ 
                    background: 'var(--builder-secondary)',
                    color: 'var(--builder-primary)',
                    fontWeight: 500
                  }}
                />
              </CardContent>

              <CardActions sx={{ p: 2, pt: 0, justifyContent: 'space-between' }}>
                <Button
                  startIcon={<PreviewIcon />}
                  onClick={() => handlePreviewForm(form.id)}
                  variant="contained"
                  size="small"
                  sx={{ 
                    background: 'var(--gradient-primary)',
                    '&:hover': { background: 'var(--gradient-primary)' }
                  }}
                >
                  Preview
                </Button>

                <Box>
                  <IconButton
                    onClick={() => handleEditForm(form.id)}
                    size="small"
                    sx={{ 
                      color: 'var(--builder-primary)',
                      '&:hover': { backgroundColor: 'var(--builder-accent)' }
                    }}
                  >
                    <EditIcon />
                  </IconButton>
                  
                  <IconButton
                    onClick={() => handleDeleteForm(form.id)}
                    size="small"
                    sx={{ 
                      color: 'var(--destructive)',
                      '&:hover': { backgroundColor: 'rgba(239, 68, 68, 0.1)' }
                    }}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Box>
              </CardActions>
            </FormCard>
          ))}
        </Box>
      )}
    </FormsContainer>
  );
};

export default MyForms;