import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  CircularProgress,
  Alert,
  Button,
} from '@mui/material';
import { apiClient } from '../lib/api';
import Header from '../components/common/Header';
import AnalyticsDashboard from '../components/analytics/AnalyticsDashboard';
import type { AnalyticsData } from '../types';

const Analytics = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      // Check authentication
      const token = localStorage.getItem('auth_token');
      if (!token) {
        navigate('/signin');
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const analytics = await apiClient.getAnalytics();
        setAnalyticsData(analytics);
      } catch (err: any) {
        console.error('Failed to fetch data:', err);
        if (err.response?.status === 401) {
          localStorage.removeItem('auth_token');
          navigate('/signin');
          return;
        }
        setError(err.response?.data?.message || 'Failed to load analytics. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);


  if (loading) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        <Header />
        <Box
          sx={{
            minHeight: 'calc(100vh - 64px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <CircularProgress />
        </Box>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        <Header />
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
          <Button variant="contained" onClick={() => navigate('/')}>
            Back to Home
          </Button>
        </Container>
      </Box>
    );
  }

  if (!analyticsData) {
    return null;
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Header />

      <Container maxWidth="xl" sx={{ py: 4 }}>
        <AnalyticsDashboard data={analyticsData} />
      </Container>
    </Box>
  );
};

export default Analytics;
