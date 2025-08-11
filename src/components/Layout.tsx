import React from 'react';
import { AppBar, Toolbar, Typography, Container, Box, Button } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import { styled } from '@mui/material/styles';

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  background: 'var(--gradient-primary)',
  boxShadow: 'var(--shadow-card)',
  '& .MuiToolbar-root': {
    minHeight: '72px',
  },
}));

const NavButton = styled(Button)(({ theme }) => ({
  color: 'white',
  textTransform: 'none',
  fontSize: '1rem',
  fontWeight: 500,
  padding: '8px 20px',
  borderRadius: '12px',
  margin: '0 4px',
  transition: 'var(--transition-smooth)',
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(8px)',
  },
  '&.active': {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(8px)',
  },
}));

const Logo = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  fontSize: '1.5rem',
  background: 'linear-gradient(45deg, white, rgba(255, 255, 255, 0.8))',
  backgroundClip: 'text',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  textDecoration: 'none',
}));

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Create Form', path: '/create' },
    { label: 'Preview', path: '/preview' },
    { label: 'My Forms', path: '/myforms' },
  ];

  return (
    <Box sx={{ minHeight: '100vh', background: 'var(--gradient-surface)' }}>
      <StyledAppBar position="sticky">
        <Toolbar>
          <Logo sx={{ flexGrow: 1, textDecoration: 'none' }}>
            <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
              FormCraft
            </Link>
          </Logo>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {navItems.map((item) => (
              <NavButton
                key={item.path}
                onClick={() => window.location.href = item.path}
                className={location.pathname === item.path ? 'active' : ''}
              >
                {item.label}
              </NavButton>
            ))}
          </Box>
        </Toolbar>
      </StyledAppBar>
      
      <Box component="main" sx={{ flexGrow: 1 }}>
        {children}
      </Box>
    </Box>
  );
};

export default Layout;