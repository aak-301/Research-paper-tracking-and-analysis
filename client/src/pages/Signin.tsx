import { useState } from 'react';
import { Box, Container, TextField, Button, Typography, Card, CardContent, Alert, Link } from '@mui/material';
import { apiClient } from '../lib/api';
import type { SignupRequest, SigninRequest } from '../types';
import loginImage from '@/assets/reading-tracker-login-page.png';

const Signin = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form state
  const [formData, setFormData] = useState<SignupRequest & SigninRequest>({
    username: '',
    email: '',
    password: '',
    name: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isSignup) {
        await apiClient.signup(formData);
      } else {
        await apiClient.signin({ email: formData.email, password: formData.password });
      }

      // Redirect to home or dashboard after successful auth
      window.location.href = '/';
    } catch (err: any) {
      setError(err.response?.data?.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ height: '100vh', display: 'flex', bgcolor: 'background.default', overflow: 'hidden' }}>
      {/* Left side - Image */}
      <Box
        sx={{
          display: { xs: 'none', lg: 'flex' },
          width: { lg: '50%' },
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: 'background.paper',
          p: 4,
          overflow: 'hidden',
        }}
      >
        <Box sx={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img
            src={loginImage}
            alt="Reading Tracker"
            style={{
              maxWidth: '100%',
              maxHeight: '100%',
              width: 'auto',
              height: 'auto',
              objectFit: 'contain'
            }}
          />
        </Box>
      </Box>

      {/* Right side - Form */}
      <Box
        sx={{
          width: { xs: '100%', lg: '50%' },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 4,
        }}
      >
        <Container maxWidth="sm">
          <Card>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ fontWeight: 'bold' }}>
                Research Paper Tracker
              </Typography>
              <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 4 }}>
                {isSignup ? 'Create your account' : 'Sign in to your account'}
              </Typography>

              {error && (
                <Alert severity="error" sx={{ mb: 3 }}>
                  {error}
                </Alert>
              )}

              <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {isSignup && (
                  <>
                    <TextField
                      id="username"
                      name="username"
                      label="Username"
                      type="text"
                      required={isSignup}
                      value={formData.username}
                      onChange={handleChange}
                      fullWidth
                      variant="outlined"
                    />

                    <TextField
                      id="name"
                      name="name"
                      label="Name (Optional)"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      fullWidth
                      variant="outlined"
                    />
                  </>
                )}

                <TextField
                  id="email"
                  name="email"
                  label="Email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  fullWidth
                  variant="outlined"
                />

                <TextField
                  id="password"
                  name="password"
                  label="Password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  fullWidth
                  variant="outlined"
                  inputProps={{ minLength: 6 }}
                />

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={loading}
                  fullWidth
                  sx={{ mt: 2 }}
                >
                  {loading ? 'Please wait...' : isSignup ? 'Sign Up' : 'Sign In'}
                </Button>
              </Box>

              <Box sx={{ mt: 4, textAlign: 'center' }}>
                <Link
                  component="button"
                  variant="body2"
                  onClick={() => {
                    setIsSignup(!isSignup);
                    setError(null);
                    setFormData({ username: '', email: '', password: '', name: '' });
                  }}
                  sx={{ cursor: 'pointer' }}
                >
                  {isSignup ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
                </Link>
              </Box>
            </CardContent>
          </Card>
        </Container>
      </Box>
    </Box>
  );
};

export default Signin;
