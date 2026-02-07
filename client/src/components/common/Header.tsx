import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  Box,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  DarkMode,
  LightMode,
  Delete,
  Menu,
  AutoAwesome,
  Analytics as AnalyticsIcon,
  Home,
  Logout,
} from '@mui/icons-material';
import { apiClient } from '../../lib/api';
import { getTheme, toggleTheme } from '../../lib/theme';
import type { User } from '../../types';

interface HeaderProps {
  showDeleteButton?: boolean;
  onDeleteClick?: () => void;
}

const Header = ({ showDeleteButton = false, onDeleteClick }: HeaderProps) => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [user, setUser] = useState<User | null>(null);
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>(getTheme());
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('auth_token');
      if (!token) {
        return;
      }

      try {
        const currentUser = await apiClient.getCurrentUser();
        setUser(currentUser);
      } catch (error) {
        // User not authenticated, but don't redirect here
        // Let individual pages handle auth
      }
    };

    fetchUser();
  }, []);

  // Update theme state when localStorage changes
  useEffect(() => {
    const interval = setInterval(() => {
      const currentTheme = getTheme();
      if (currentTheme !== themeMode) {
        setThemeMode(currentTheme);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [themeMode]);


  const handleSignout = () => {
    apiClient.signout();
    navigate('/signin');
    setDrawerOpen(false);
  };

  const handleDrawerToggle = () => {
    setDrawerOpen(!drawerOpen);
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    setDrawerOpen(false);
  };

  const handleThemeToggle = () => {
    const newTheme = toggleTheme();
    setThemeMode(newTheme);
    if (isMobile) {
      setDrawerOpen(false);
    }
  };

  // Drawer content
  const drawerContent = (
    <Box sx={{ width: 280, height: '100%' }}>
      <Box sx={{ p: 2 }}>
        <Typography variant="h6" component="div" sx={{ fontWeight: 'bold', mb: 1 }}>
          Research Paper Tracker
        </Typography>
        {user && (
          <Typography variant="body2" color="text.secondary">
            Welcome, {user.name || user.username}!
          </Typography>
        )}
      </Box>
      <Divider />
      <List>
        <ListItem disablePadding>
          <ListItemButton onClick={() => handleNavigation('/')}>
            <ListItemIcon>
              <Home />
            </ListItemIcon>
            <ListItemText primary="Home" />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton onClick={() => handleNavigation('/ai-analysis')}>
            <ListItemIcon>
              <AutoAwesome />
            </ListItemIcon>
            <ListItemText primary="AI Analysis" />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton onClick={() => handleNavigation('/analytics')}>
            <ListItemIcon>
              <AnalyticsIcon />
            </ListItemIcon>
            <ListItemText primary="Analytics" />
          </ListItemButton>
        </ListItem>
        {showDeleteButton && onDeleteClick && (
          <ListItem disablePadding>
            <ListItemButton
              onClick={() => {
                onDeleteClick();
                setDrawerOpen(false);
              }}
              sx={{
                color: 'error.main',
                '&:hover': {
                  bgcolor: (theme) => theme.palette.mode === 'dark'
                    ? 'rgba(239, 68, 68, 0.1)'
                    : 'rgba(220, 38, 38, 0.05)',
                },
              }}
            >
              <ListItemIcon sx={{ color: 'error.main' }}>
                <Delete />
              </ListItemIcon>
              <ListItemText primary="Delete Paper" />
            </ListItemButton>
          </ListItem>
        )}
      </List>
      <Divider />
      <List>
        <ListItem disablePadding>
          <ListItemButton onClick={handleThemeToggle}>
            <ListItemIcon>
              {themeMode === 'dark' ? <LightMode /> : <DarkMode />}
            </ListItemIcon>
            <ListItemText primary={themeMode === 'dark' ? 'Light Mode' : 'Dark Mode'} />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton onClick={handleSignout}>
            <ListItemIcon>
              <Logout />
            </ListItemIcon>
            <ListItemText primary="Sign Out" />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <>
      <AppBar position="static" color="default" elevation={1}>
        <Toolbar>
          <Typography
            variant="h6"
            component="div"
            onClick={() => navigate('/', { replace: true })}
            sx={{
              flexGrow: 1,
              fontWeight: 'bold',
              cursor: 'pointer',
              '&:hover': {
                opacity: 0.8,
              },
              transition: 'opacity 0.2s ease',
            }}
          >
            Research Paper Tracker
          </Typography>
          {user && !isMobile && (
            <Typography 
              variant="body2" 
              color="text.secondary" 
              sx={{ 
                mr: 2,
                display: { xs: 'none', sm: 'block' },
              }}
            >
              Welcome, {user.name || user.username}!
            </Typography>
          )}
          {!isMobile && (
            <>
              <Button
                color="inherit"
                onClick={() => navigate('/ai-analysis')}
                sx={{ mr: 1 }}
              >
                AI Analysis
              </Button>
              <Button
                color="inherit"
                onClick={() => navigate('/analytics')}
                sx={{ mr: 1 }}
              >
                Analytics
              </Button>
              <IconButton
                color="inherit"
                onClick={handleThemeToggle}
                sx={{ mr: 1 }}
                aria-label="toggle theme"
              >
                {themeMode === 'dark' ? <LightMode /> : <DarkMode />}
              </IconButton>
              {showDeleteButton && onDeleteClick && (
                <Button
                  color="error"
                  variant="outlined"
                  startIcon={<Delete />}
                  onClick={onDeleteClick}
                  sx={{
                    mr: 2,
                    borderColor: 'error.main',
                    '&:hover': {
                      borderColor: 'error.dark',
                      bgcolor: (theme) => theme.palette.mode === 'dark' 
                        ? 'rgba(239, 68, 68, 0.1)' 
                        : 'rgba(220, 38, 38, 0.05)',
                    },
                  }}
                >
                  Delete
                </Button>
              )}
              <Button color="inherit" onClick={handleSignout}>
                Sign Out
              </Button>
            </>
          )}
          {isMobile && (
            <IconButton
              color="inherit"
              edge="end"
              onClick={handleDrawerToggle}
              aria-label="open drawer"
            >
              <Menu />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
};

export default Header;
