import React from 'react';
import { 
  Container, 
  Typography, 
  Box, 
  Button, 
  Grid,
  Card,
  CardContent,
  CardActions
} from '@mui/material';
import { 
  Build as BuildIcon,
  Preview as PreviewIcon,
  Folder as FolderIcon,
  AutoAwesome as AutoAwesomeIcon
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';

const HeroSection = styled(Box)(({ theme }) => ({
  background: 'var(--gradient-primary)',
  padding: '6rem 0',
  textAlign: 'center',
  color: 'white',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.1) 0%, transparent 50%)',
  }
}));

const FeatureCard = styled(Card)(({ theme }) => ({
  height: '100%',
  background: 'white',
  border: '1px solid var(--builder-border)',
  borderRadius: '20px',
  boxShadow: 'var(--shadow-card)',
  transition: 'var(--transition-smooth)',
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: 'var(--shadow-form)',
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: 'var(--gradient-primary)',
  }
}));

const ActionButton = styled(Button)(({ theme }) => ({
  background: 'white',
  color: 'var(--builder-primary)',
  borderRadius: '12px',
  padding: '12px 32px',
  fontSize: '1.1rem',
  fontWeight: 600,
  boxShadow: 'var(--shadow-button)',
  '&:hover': {
    background: 'rgba(255, 255, 255, 0.9)',
    transform: 'translateY(-2px)',
  },
}));

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <BuildIcon sx={{ fontSize: 48, color: 'var(--builder-primary)' }} />,
      title: 'Form Builder',
      description: 'Create dynamic forms with drag-and-drop interface. Add text fields, dropdowns, checkboxes, and more.',
      action: 'Start Building',
      path: '/create'
    },
    {
      icon: <PreviewIcon sx={{ fontSize: 48, color: 'var(--builder-primary)' }} />,
      title: 'Live Preview',
      description: 'See exactly how your forms will look and behave for end users with real-time validation.',
      action: 'View Preview',
      path: '/preview'
    },
    {
      icon: <FolderIcon sx={{ fontSize: 48, color: 'var(--builder-primary)' }} />,
      title: 'Form Management',
      description: 'Save, organize, and manage all your forms in one place with easy access and editing.',
      action: 'My Forms',
      path: '/myforms'
    }
  ];

  return (
    <Box sx={{ minHeight: 'calc(100vh - 72px)' }}>
      {/* Hero Section */}
      <HeroSection>
        <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
            <AutoAwesomeIcon sx={{ fontSize: 60, mr: 2 }} />
            <Typography variant="h2" component="h1" sx={{ fontWeight: 800 }}>
              FormCraft
            </Typography>
          </Box>
          
          <Typography variant="h5" sx={{ mb: 4, opacity: 0.9, fontWeight: 400 }}>
            Build powerful, dynamic forms with advanced validations and derived fields
          </Typography>
          
          <Typography variant="body1" sx={{ mb: 6, fontSize: '1.2rem', opacity: 0.8 }}>
            Create professional forms with custom fields, real-time validation, and intelligent derived fields that auto-calculate based on user input.
          </Typography>
          
          <ActionButton onClick={() => navigate('/create')}>
            Get Started Now
          </ActionButton>
        </Container>
      </HeroSection>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant="h3" component="h2" gutterBottom sx={{ 
            fontWeight: 700,
            background: 'var(--gradient-primary)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Everything You Need
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Powerful tools to create and manage professional forms
          </Typography>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 4 }}>
          {features.map((feature, index) => (
            <FeatureCard key={index}>
              <CardContent sx={{ p: 4, textAlign: 'center' }}>
                <Box sx={{ mb: 3 }}>
                  {feature.icon}
                </Box>
                
                <Typography variant="h5" component="h3" gutterBottom sx={{ fontWeight: 600 }}>
                  {feature.title}
                </Typography>
                
                <Typography variant="body1" color="text.secondary" paragraph>
                  {feature.description}
                </Typography>
              </CardContent>
              
              <CardActions sx={{ p: 3, pt: 0, justifyContent: 'center' }}>
                <Button
                  variant="contained"
                  onClick={() => navigate(feature.path)}
                  sx={{ 
                    background: 'var(--gradient-primary)',
                    borderRadius: '10px',
                    px: 3,
                    py: 1.5,
                    '&:hover': { 
                      background: 'var(--gradient-primary)',
                      transform: 'scale(1.05)'
                    }
                  }}
                >
                  {feature.action}
                </Button>
              </CardActions>
            </FeatureCard>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Index;
