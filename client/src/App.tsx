import { useState, useEffect, useMemo } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { getTheme, createAppTheme } from './lib/theme';
import Signin from './pages/Signin';
import Home from './pages/Home';
import AddPaper from './pages/AddPaper';
import Analytics from './pages/Analytics';
import PaperDetails from './pages/PaperDetails';
import AIAnalysis from './pages/AIAnalysis';

function App() {
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>(getTheme());

  // Listen for theme changes
  useEffect(() => {
    const interval = setInterval(() => {
      const currentTheme = getTheme();
      if (currentTheme !== themeMode) {
        setThemeMode(currentTheme);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [themeMode]);

  const theme = useMemo(() => createAppTheme(themeMode), [themeMode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline enableColorScheme />
      <BrowserRouter>
        <Routes>
          <Route path="/signin" element={<Signin />} />
          <Route path="/" element={<Home />} />
          <Route path="/add-paper" element={<AddPaper />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/ai-analysis" element={<AIAnalysis />} />
          <Route path="/papers/:id" element={<PaperDetails />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
