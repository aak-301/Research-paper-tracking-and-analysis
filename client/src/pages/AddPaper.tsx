import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
} from '@mui/material';
import Header from '../components/common/Header';
import AddPaperForm from '../components/paper/AddPaperForm';

const AddPaper = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem('auth_token');
    if (!token) {
      navigate('/signin');
    }
  }, [navigate]);

  const handleSuccess = () => {
    // Redirect to home page after successful paper creation
    navigate('/');
  };

  const handleCancel = () => {
    navigate('/');
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Header />

      <Container maxWidth="md" sx={{ py: 4 }}>
        <Card>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', mb: 1 }}>
              Add Research Paper
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
              Fill in the details below to add a new research paper to your library
            </Typography>

            <AddPaperForm onSuccess={handleSuccess} onCancel={handleCancel} />
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default AddPaper;
