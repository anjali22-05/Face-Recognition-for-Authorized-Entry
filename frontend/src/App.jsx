import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  ThemeProvider, 
  createTheme, 
  CssBaseline, 
  AppBar, 
  Toolbar, 
  Typography, 
  Tabs, 
  Tab, 
  Box,
  Container
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import FaceRetouchingNaturalIcon from '@mui/icons-material/FaceRetouchingNatural';
import FingerprintIcon from '@mui/icons-material/Fingerprint';
import { Toaster } from 'react-hot-toast';

import Register from './components/Register';
import Attendance from './components/Attendance';
import Dashboard from './components/Dashboard';

// Create an Ultra-Premium Deep Dark Theme
const deepDarkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#6366f1', // Indigo 500
      light: '#818cf8',
      dark: '#4f46e5',
    },
    secondary: {
      main: '#10b981', // Emerald 500
      light: '#34d399',
      dark: '#059669',
    },
    background: {
      default: '#0f172a', // Slate 900
      paper: '#1e293b',   // Slate 800
    },
    text: {
      primary: '#f8fafc',
      secondary: '#94a3b8',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h3: { fontWeight: 800, letterSpacing: '-0.02em' },
    h4: { fontWeight: 700, letterSpacing: '-0.01em' },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: 'none',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none', // Remove default standard elevation overlay
          border: '1px solid rgba(255, 255, 255, 0.05)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          padding: '10px 24px',
          '&:hover': {
            boxShadow: 'none',
          },
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
          color: '#ffffff',
          transition: 'transform 0.2s',
          '&:hover': {
            background: 'linear-gradient(135deg, #4f46e5 0%, #9333ea 100%)',
            transform: 'translateY(-1px)',
            boxShadow: '0 8px 20px -6px rgba(99, 102, 241, 0.5)',
          },
        },
        containedSecondary: {
            background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
            color: '#ffffff',
            transition: 'transform 0.2s',
            '&:hover': {
              background: 'linear-gradient(135deg, #059669 0%, #0891b2 100%)',
              transform: 'translateY(-1px)',
              boxShadow: '0 8px 20px -6px rgba(16, 185, 129, 0.5)',
            },
        }
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'rgba(30, 41, 59, 0.7)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.3)',
        },
      },
    },
  },
});

function NavigationTabs() {
  const location = useLocation();
  const [value, setValue] = useState(location.pathname);

  useEffect(() => {
    setValue(location.pathname);
  }, [location]);

  return (
    <Tabs 
      value={value} 
      textColor="primary"
      indicatorColor="primary"
      sx={{ 
        '& .MuiTabs-indicator': {
          height: 3,
          borderTopLeftRadius: 3,
          borderTopRightRadius: 3,
        }
      }}
    >
      <Tab 
        icon={<DashboardIcon />} 
        iconPosition="start" 
        label="Overview" 
        value="/" 
        component={Link} 
        to="/" 
        sx={{ minHeight: 64 }}
      />
      <Tab 
        icon={<PersonAddIcon />} 
        iconPosition="start" 
        label="Register Identity" 
        value="/register" 
        component={Link} 
        to="/register" 
        sx={{ minHeight: 64 }}
      />
      <Tab 
        icon={<FaceRetouchingNaturalIcon />} 
        iconPosition="start" 
        label="Authentication" 
        value="/attendance" 
        component={Link} 
        to="/attendance" 
        sx={{ minHeight: 64 }}
      />
    </Tabs>
  );
}

function App() {
  return (
    <ThemeProvider theme={deepDarkTheme}>
      <CssBaseline />
      <Router>
        <Toaster 
          position="bottom-right" 
          toastOptions={{
            style: {
              background: '#334155',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 8px 16px rgba(0,0,0,0.4)'
            }
          }} 
        />
        
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'radial-gradient(circle at 15% 50%, rgba(99, 102, 241, 0.1) 0%, transparent 40%), radial-gradient(circle at 85% 30%, rgba(16, 185, 129, 0.08) 0%, transparent 40%)', backgroundAttachment: 'fixed' }}>
          <AppBar position="sticky">
            <Container maxWidth="xl">
              <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Box sx={{ 
                    background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)', 
                    borderRadius: 2, 
                    p: 0.75, 
                    display: 'flex', 
                    mr: 2 
                  }}>
                    <FingerprintIcon sx={{ color: 'white' }} />
                  </Box>
                  <Typography
                    variant="h6"
                    noWrap
                    sx={{
                      mr: 2,
                      display: { xs: 'none', md: 'flex' },
                      fontWeight: 800,
                      letterSpacing: '.1rem',
                      background: 'linear-gradient(to right, #818cf8, #c084fc)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    MUI-AUTH
                  </Typography>
                </Box>
                
                <Box sx={{ display: { xs: 'none', md: 'block' } }}>
                   <NavigationTabs />
                </Box>
              </Toolbar>
            </Container>
          </AppBar>
          
          <Container component="main" maxWidth="lg" sx={{ flexGrow: 1, py: { xs: 4, md: 8 } }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/register" element={<Register />} />
              <Route path="/attendance" element={<Attendance />} />
            </Routes>
          </Container>
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;
