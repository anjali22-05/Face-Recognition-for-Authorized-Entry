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
  Container,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import FaceRetouchingNaturalIcon from '@mui/icons-material/FaceRetouchingNatural';
import FingerprintIcon from '@mui/icons-material/Fingerprint';
import EmailIcon from '@mui/icons-material/Email';
import MenuIcon from '@mui/icons-material/Menu';
import { Toaster } from 'react-hot-toast';

// Component Imports
import Register from './components/Register';
import Attendance from './components/Attendance';
import Dashboard from './components/Dashboard';
import EmailAuth from './components/EmailAuth';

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
          backgroundImage: 'none',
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

// Centralized Navigation Data
const navItems = [
  { label: 'Overview', path: '/', icon: <DashboardIcon /> },
  { label: 'Register Identity', path: '/register', icon: <PersonAddIcon /> },
  { label: 'Authentication', path: '/attendance', icon: <FaceRetouchingNaturalIcon /> },
  { label: 'Email Authentication', path: '/email-auth', icon: <EmailIcon /> },
];

function Navigation() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [value, setValue] = useState(location.pathname);

  useEffect(() => {
    setValue(location.pathname);
  }, [location]);

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  // Prevent MUI Tab warnings if on a 404 or unlisted route
  const isValidRoute = navItems.some(item => item.path === value);
  const tabValue = isValidRoute ? value : false;

  const drawerContent = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center', height: '100%', bgcolor: 'background.paper' }}>
      <Box sx={{ my: 3, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Box sx={{ 
          background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)', 
          borderRadius: 2, 
          p: 0.75, 
          display: 'flex', 
          mr: 1.5 
        }}>
          <FingerprintIcon sx={{ color: 'white' }} />
        </Box>
        <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: '.1rem', color: '#fff' }}>
          Face Recognition App
        </Typography>
      </Box>
      <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)' }} />
      <List sx={{ mt: 2, px: 2 }}>
        {navItems.map((item) => (
          <ListItem key={item.path} disablePadding sx={{ mb: 1 }}>
            <ListItemButton 
              component={Link} 
              to={item.path} 
              selected={value === item.path}
              sx={{ 
                borderRadius: 2,
                '&.Mui-selected': {
                  bgcolor: 'rgba(99, 102, 241, 0.15)',
                  '&:hover': { bgcolor: 'rgba(99, 102, 241, 0.25)' }
                }
              }}
            >
              <ListItemIcon sx={{ color: value === item.path ? 'primary.main' : 'text.secondary', minWidth: 40 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText 
                primary={item.label} 
                primaryTypographyProps={{ 
                  fontWeight: value === item.path ? 600 : 400,
                  color: value === item.path ? 'primary.main' : 'text.primary'
                }} 
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar position="static">
        <Box sx={{ width: '100%', px: { xs: 2, sm: 4, md: 8 } }}>
          <Toolbar disableGutters sx={{display: 'flex', justifyContent: 'space-between' }}>
            
            {/* Mobile Hamburger Menu */}
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { md: 'none' } }}
            >
              <MenuIcon />
            </IconButton>

            {/* Logo Section */}
            <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: { xs: 1, md: 0 } }}>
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
                component={Link}
                to="/"
                sx={{
                  mr: 4,
                  display: 'flex',
                  fontWeight: 800,
                  letterSpacing: '.1rem',
                  background: 'linear-gradient(to right, #818cf8, #c084fc)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  textDecoration: 'none',
                }}
              >
                Face Recognition App
              </Typography>
            </Box>
            
            {/* Desktop Tabs */}
            <Box sx={{ display:"flex", alignItems: 'center', flexGrow: 1, justifyContent: 'flex-end' }}>
              <Tabs 
                value={tabValue} 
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
                {navItems.map((item) => (
                  <Tab 
                    key={item.path}
                    icon={item.icon} 
                    iconPosition="start" 
                    label={item.label} 
                    value={item.path} 
                    component={Link} 
                    to={item.path} 
                    sx={{ minHeight: 64, px: 3 }}
                  />
                ))}
              </Tabs>
            </Box>
          </Toolbar>
        </Box>
      </AppBar>

      {/* Mobile Drawer Slide-Out */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }} // Better open performance on mobile
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 280 },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
}

function App() {
  return (
    <ThemeProvider theme={deepDarkTheme}>
      <CssBaseline />
      <Router>
        <Toaster 
          position="top-right" 
          toastOptions={{
            style: {
              background: '#334155',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 8px 16px rgba(0,0,0,0.4)'
            }
          }} 
        />
        
        <Box sx={{ 
          display: 'flex', 
          width: '100%', 
          flexDirection: 'column', 
          minHeight: '100vh', 
          background: 'radial-gradient(circle at 15% 50%, rgba(99, 102, 241, 0.1) 0%, transparent 40%), radial-gradient(circle at 85% 30%, rgba(16, 185, 129, 0.08) 0%, transparent 40%)', 
          backgroundAttachment: 'fixed' 
        }}>
          
          <Navigation />
          
          <Box component="main" sx={{ flexGrow: 1, width: '100%', px: { xs: 2, sm: 4, md: 8 }, py: { xs: 4, md: 8 } }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/register" element={<Register />} />
              <Route path="/attendance" element={<Attendance />} />
              <Route path="/email-auth" element={<EmailAuth />} />
              <Route path="*" element={
                <Typography variant="h4" align="center" sx={{ mt: 8, color: 'text.secondary' }}>
                  404 - Page Not Found
                </Typography>
              } />
            </Routes>
          </Box>
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;