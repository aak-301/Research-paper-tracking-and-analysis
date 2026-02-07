import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
} from '@mui/material';
import { DarkMode, LightMode, Delete } from '@mui/icons-material';
import { apiClient } from '../../lib/api';
import { getTheme, toggleTheme } from '../../lib/theme';
import type { User } from '../../types';

interface HeaderProps {
  showDeleteButton?: boolean;
  onDeleteClick?: () => void;
}

const Header = ({ showDeleteButton = false, onDeleteClick }: HeaderProps) => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>(getTheme());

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

  const handleThemeToggle = () => {
    const newTheme = toggleTheme();
    setThemeMode(newTheme);
  };

  const handleSignout = () => {
    apiClient.signout();
    navigate('/signin');
  };

  return (
    <AppBar position="static" color="default" elevation={1}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
          Research Paper Tracker
        </Typography>
        {user && (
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
      </Toolbar>
    </AppBar>
  );
};

export default Header;
