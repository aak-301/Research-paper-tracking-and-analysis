import { createTheme, Theme } from '@mui/material/styles';

// Theme management utilities

export type ThemeMode = 'light' | 'dark';

/**
 * Get current theme from localStorage or default to 'dark'
 */
export const getTheme = (): ThemeMode => {
  if (typeof window === 'undefined') return 'dark';
  
  const stored = localStorage.getItem('theme') as ThemeMode;
  if (stored === 'light' || stored === 'dark') {
    return stored;
  }
  
  // Default to dark mode
  return 'dark';
};

/**
 * Set theme and update DOM
 */
export const setTheme = (theme: ThemeMode): void => {
  if (typeof window === 'undefined') return;
  
  localStorage.setItem('theme', theme);
  document.documentElement.setAttribute('data-theme', theme);
};

/**
 * Toggle between light and dark theme
 */
export const toggleTheme = (): ThemeMode => {
  const currentTheme = getTheme();
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  setTheme(newTheme);
  return newTheme;
};

/**
 * Initialize theme on app load
 */
export const initTheme = (): void => {
  if (typeof window === 'undefined') return;
  
  const theme = getTheme();
  setTheme(theme);
};

// MUI Theme configuration - Paper/Reading theme
export const createAppTheme = (mode: ThemeMode): Theme => {
  const isDark = mode === 'dark';

  return createTheme({
    palette: {
      mode: mode,
      primary: {
        main: isDark ? '#93C5FD' : '#2C3E50', // --accent-primary (Soft Ink Blue / Deep Ink Blue)
        light: isDark ? '#BFDBFE' : '#34495E',
        dark: isDark ? '#60A5FA' : '#1A252F',
      },
      secondary: {
        main: isDark ? '#D6B48C' : '#8B6F4E', // --accent-secondary (Aged Bookmark / Bookmark Brown)
        light: isDark ? '#E8D4B8' : '#A6876A',
        dark: isDark ? '#C4976B' : '#6B5639',
      },
      background: {
        default: isDark ? '#0F172A' : '#F8F5F1', // --bg-primary (Night Paper / Soft Paper)
        paper: isDark ? '#1E293B' : '#FFFFFF', // --bg-secondary (Dark Sheets / Cards / Sheets)
      },
      text: {
        primary: isDark ? '#E5E7EB' : '#1F2933', // --text-primary (Soft White Ink / Ink Black)
        secondary: isDark ? '#9CA3AF' : '#6B7280', // --text-secondary (Muted Gray)
      },
      error: {
        main: isDark ? '#EF4444' : '#DC2626', // --error
      },
      warning: {
        main: isDark ? '#F59E0B' : '#D97706', // --warning
      },
      success: {
        main: isDark ? '#22C55E' : '#16A34A', // --success
      },
      divider: isDark ? '#334155' : '#E5E7EB', // --border-primary
    },
    typography: {
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: (theme) => ({
          body: {
            backgroundColor: theme.palette.background.default,
            color: theme.palette.text.primary,
          },
          html: {
            backgroundColor: theme.palette.background.default,
          },
          '#root': {
            backgroundColor: theme.palette.background.default,
          },
        }),
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            borderRadius: 8,
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            boxShadow: isDark 
              ? '0 1px 3px rgba(0, 0, 0, 0.3)' 
              : '0 1px 3px rgba(0, 0, 0, 0.1)',
            // Card uses background.paper from palette automatically
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: 8,
              backgroundColor: isDark ? '#1E293B' : '#FFFFFF', // --bg-secondary
            },
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: isDark ? '#334155' : '#E5E7EB', // --border-primary
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: isDark ? '#93C5FD' : '#2C3E50', // --accent-primary
            },
            '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: isDark ? '#93C5FD' : '#2C3E50', // --accent-primary
            },
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: isDark ? '#1E293B' : '#FFFFFF', // --bg-secondary (Dark Sheets / Cards / Sheets)
            color: isDark ? '#E5E7EB' : '#1F2933', // --text-primary (Soft White Ink / Ink Black)
            boxShadow: isDark 
              ? '0 1px 3px rgba(0, 0, 0, 0.3)' 
              : '0 1px 3px rgba(0, 0, 0, 0.1)',
          },
        },
      },
    },
  });
};
