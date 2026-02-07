import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  useTheme,
} from '@mui/material';
import { Delete } from '@mui/icons-material';
import { apiClient } from '../lib/api';
import Header from '../components/common/Header';
import AddPaperForm from '../components/paper/AddPaperForm';
import type { Paper } from '../types';

const PaperDetails = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const { id } = useParams<{ id: string }>();
  const [paper, setPaper] = useState<Paper | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      // Check authentication
      const token = localStorage.getItem('auth_token');
      if (!token) {
        navigate('/signin');
        return;
      }

      if (!id) {
        setError('Paper ID is required');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const paperData = await apiClient.getPaperById(id);
        setPaper(paperData);
      } catch (err: any) {
        console.error('Failed to fetch data:', err);
        if (err.response?.status === 401) {
          localStorage.removeItem('auth_token');
          navigate('/signin');
          return;
        }
        setError(err.response?.data?.message || 'Failed to load paper. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, navigate]);


  const handleUpdateSuccess = () => {
    // Optionally refresh the paper data or just show success message
    // For now, we'll just navigate back to home
    navigate('/');
  };

  const handleDeleteClick = () => {
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!id) return;

    try {
      setDeleting(true);
      await apiClient.deletePaper(id);
      setDeleteDialogOpen(false);
      // Navigate to home after successful deletion
      navigate('/');
    } catch (err: any) {
      console.error('Failed to delete paper:', err);
      setError(err.response?.data?.message || 'Failed to delete paper. Please try again.');
      setDeleteDialogOpen(false);
    } finally {
      setDeleting(false);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
  };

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

  if (error && !paper) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        <Header />
        <Container maxWidth="md" sx={{ py: 4 }}>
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

  if (!paper) {
    return null;
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Header showDeleteButton={true} onDeleteClick={handleDeleteClick} />

      <Container maxWidth="md" sx={{ py: 4 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <Card>
          <CardContent sx={{ p: { xs: 2, sm: 4 } }}>
            <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
              Edit Paper Details
            </Typography>
            <AddPaperForm
              paperId={paper._id}
              initialData={paper}
              onSuccess={handleUpdateSuccess}
              onCancel={() => navigate('/')}
            />
          </CardContent>
        </Card>
      </Container>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={handleDeleteCancel}
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-description"
      >
        <DialogTitle id="delete-dialog-title" sx={{ color: theme.palette.error.main }}>
          Delete Paper?
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="delete-dialog-description">
            Are you sure you want to delete "{paper.paperTitle}"? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteCancel} disabled={deleting}>
            Cancel
          </Button>
          <Button
            onClick={handleDeleteConfirm}
            color="error"
            variant="contained"
            disabled={deleting}
            startIcon={deleting ? <CircularProgress size={16} /> : <Delete />}
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PaperDetails;
