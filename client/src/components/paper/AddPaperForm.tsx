import { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  MenuItem,
  Grid,
  Alert,
  Typography,
  Paper,
  Divider,
  useTheme,
  InputAdornment,
} from '@mui/material';
import {
  Title as TitleIcon,
  Person as PersonIcon,
  Numbers as NumbersIcon,
  Category as CategoryIcon,
  Bookmark as BookmarkIcon,
  Star as StarIcon,
  CalendarToday as CalendarIcon,
  Link as LinkIcon,
} from '@mui/icons-material';
import { useEffect } from 'react';
import { apiClient } from '../../lib/api';
import type { CreatePaperRequest, Paper as PaperType } from '../../types';
import { ResearchDomain, ReadingStage, ImpactScore } from '../../helpers/constants';

interface AddPaperFormProps {
  paperId?: string;
  initialData?: PaperType;
  onSuccess?: () => void;
  onCancel?: () => void;
}

const AddPaperForm = ({ paperId, initialData, onSuccess, onCancel }: AddPaperFormProps) => {
  const theme = useTheme();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isEditMode = !!paperId;
  
  // Initialize form data with initialData if provided (edit mode)
  const [formData, setFormData] = useState<CreatePaperRequest>(() => {
    if (initialData) {
      return {
        paperTitle: initialData.paperTitle,
        firstAuthorName: initialData.firstAuthorName,
        researchDomain: initialData.researchDomain,
        readingStage: initialData.readingStage,
        citationCount: initialData.citationCount,
        impactScore: initialData.impactScore,
        dateAdded: new Date(initialData.dateAdded).toISOString().split('T')[0],
        url: initialData.url || '',
      };
    }
    return {
      paperTitle: '',
      firstAuthorName: '',
      researchDomain: '',
      readingStage: '',
      citationCount: 0,
      impactScore: '',
      dateAdded: new Date().toISOString().split('T')[0], // Default to today in YYYY-MM-DD format
      url: '',
    };
  });

  // Update form data when initialData changes
  useEffect(() => {
    if (initialData) {
      setFormData({
        paperTitle: initialData.paperTitle,
        firstAuthorName: initialData.firstAuthorName,
        researchDomain: initialData.researchDomain,
        readingStage: initialData.readingStage,
        citationCount: initialData.citationCount,
        impactScore: initialData.impactScore,
        dateAdded: new Date(initialData.dateAdded).toISOString().split('T')[0],
        url: initialData.url || '',
      });
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'citationCount' ? parseInt(value, 10) || 0 : value,
    });
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Validation
    if (!formData.paperTitle.trim()) {
      setError('Paper title is required');
      setLoading(false);
      return;
    }
    if (!formData.firstAuthorName.trim()) {
      setError('First author name is required');
      setLoading(false);
      return;
    }
    if (!formData.researchDomain) {
      setError('Research domain is required');
      setLoading(false);
      return;
    }
    if (!formData.readingStage) {
      setError('Reading stage is required');
      setLoading(false);
      return;
    }
    if (!formData.impactScore) {
      setError('Impact score is required');
      setLoading(false);
      return;
    }
    if (!formData.dateAdded) {
      setError('Date added is required');
      setLoading(false);
      return;
    }

    try {
      // Convert date to ISO string format
      const dateAddedISO = new Date(formData.dateAdded).toISOString();
      
      // Prepare submission data - convert empty URL string to undefined
      const submissionData = {
        ...formData,
        dateAdded: dateAddedISO,
        url: formData.url?.trim() || undefined,
      };
      
      if (isEditMode && paperId) {
        // Update existing paper
        await apiClient.updatePaper(paperId, submissionData);
      } else {
        // Create new paper
        await apiClient.createPaper(submissionData);
      }

      if (onSuccess) {
        onSuccess();
      }
    } catch (err: any) {
      setError(err.response?.data?.message || `Failed to ${isEditMode ? 'update' : 'create'} paper. Please try again.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
      {error && (
        <Alert 
          severity="error" 
          sx={{ 
            mb: 3,
            borderRadius: 2,
            border: `1px solid ${theme.palette.error.main}`,
          }}
        >
          {error}
        </Alert>
      )}

      {/* Basic Information Section */}
      <Paper
        elevation={0}
        sx={{
          p: 3,
          mb: 3,
          borderRadius: 2,
          bgcolor: theme.palette.mode === 'dark' 
            ? 'rgba(147, 197, 253, 0.05)' 
            : 'rgba(44, 62, 80, 0.03)',
          border: `1px solid ${theme.palette.mode === 'dark' ? 'rgba(147, 197, 253, 0.2)' : 'rgba(44, 62, 80, 0.1)'}`,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <TitleIcon sx={{ color: theme.palette.primary.main, mr: 1 }} />
          <Typography
            variant="h6"
            sx={{
              color: theme.palette.primary.main,
              fontWeight: 600,
            }}
          >
            Basic Information
          </Typography>
        </Box>
        <Divider sx={{ mb: 3, borderColor: theme.palette.divider }} />

        <Grid container spacing={3}>
          <Grid item xs={12}>
            <TextField
              id="paperTitle"
              name="paperTitle"
              label="Paper Title"
              type="text"
              required
              value={formData.paperTitle}
              onChange={handleChange}
              fullWidth
              variant="outlined"
              placeholder="Enter the title of the research paper"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <TitleIcon sx={{ color: theme.palette.text.secondary, fontSize: 20 }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '&:hover fieldset': {
                    borderColor: theme.palette.primary.main,
                  },
                  '&.Mui-focused fieldset': {
                    borderWidth: 2,
                  },
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: theme.palette.primary.main,
                },
              }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              id="firstAuthorName"
              name="firstAuthorName"
              label="First Author Name"
              type="text"
              required
              value={formData.firstAuthorName}
              onChange={handleChange}
              fullWidth
              variant="outlined"
              placeholder="Enter first author's name"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonIcon sx={{ color: theme.palette.text.secondary, fontSize: 20 }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '&:hover fieldset': {
                    borderColor: theme.palette.primary.main,
                  },
                  '&.Mui-focused fieldset': {
                    borderWidth: 2,
                  },
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: theme.palette.primary.main,
                },
              }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              id="citationCount"
              name="citationCount"
              label="Citation Count"
              type="number"
              required
              value={formData.citationCount}
              onChange={handleChange}
              fullWidth
              variant="outlined"
              inputProps={{ min: 0 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <NumbersIcon sx={{ color: theme.palette.text.secondary, fontSize: 20 }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '&:hover fieldset': {
                    borderColor: theme.palette.primary.main,
                  },
                  '&.Mui-focused fieldset': {
                    borderWidth: 2,
                  },
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: theme.palette.primary.main,
                },
              }}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              id="url"
              name="url"
              label="Paper URL"
              type="url"
              value={formData.url || ''}
              onChange={handleChange}
              fullWidth
              variant="outlined"
              placeholder="https://example.com/paper.pdf"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LinkIcon sx={{ color: theme.palette.text.secondary, fontSize: 20 }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '&:hover fieldset': {
                    borderColor: theme.palette.primary.main,
                  },
                  '&.Mui-focused fieldset': {
                    borderWidth: 2,
                  },
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: theme.palette.primary.main,
                },
              }}
            />
          </Grid>
        </Grid>
      </Paper>

      {/* Classification Section */}
      <Paper
        elevation={0}
        sx={{
          p: 3,
          mb: 3,
          borderRadius: 2,
          bgcolor: theme.palette.mode === 'dark' 
            ? 'rgba(214, 180, 140, 0.05)' 
            : 'rgba(139, 111, 78, 0.03)',
          border: `1px solid ${theme.palette.mode === 'dark' ? 'rgba(214, 180, 140, 0.2)' : 'rgba(139, 111, 78, 0.1)'}`,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <CategoryIcon sx={{ color: theme.palette.secondary.main, mr: 1 }} />
          <Typography
            variant="h6"
            sx={{
              color: theme.palette.secondary.main,
              fontWeight: 600,
            }}
          >
            Classification & Status
          </Typography>
        </Box>
        <Divider sx={{ mb: 3, borderColor: theme.palette.divider }} />

        <Grid container spacing={3}>
          <Grid item xs={12} sm={4}>
            <TextField
              id="researchDomain"
              name="researchDomain"
              label="Research Domain"
              select
              required
              value={formData.researchDomain}
              onChange={handleChange}
              fullWidth
              variant="outlined"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <CategoryIcon sx={{ color: theme.palette.text.secondary, fontSize: 20 }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '&:hover fieldset': {
                    borderColor: theme.palette.secondary.main,
                  },
                  '&.Mui-focused fieldset': {
                    borderWidth: 2,
                    borderColor: theme.palette.secondary.main,
                  },
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: theme.palette.secondary.main,
                },
              }}
            >
              {Object.values(ResearchDomain).map((domain) => (
                <MenuItem key={domain} value={domain}>
                  {domain}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={12} sm={4}>
            <TextField
              id="readingStage"
              name="readingStage"
              label="Reading Stage"
              select
              required
              value={formData.readingStage}
              onChange={handleChange}
              fullWidth
              variant="outlined"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <BookmarkIcon sx={{ color: theme.palette.text.secondary, fontSize: 20 }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '&:hover fieldset': {
                    borderColor: theme.palette.secondary.main,
                  },
                  '&.Mui-focused fieldset': {
                    borderWidth: 2,
                    borderColor: theme.palette.secondary.main,
                  },
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: theme.palette.secondary.main,
                },
              }}
            >
              {Object.values(ReadingStage).map((stage) => (
                <MenuItem key={stage} value={stage}>
                  {stage}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={12} sm={4}>
            <TextField
              id="impactScore"
              name="impactScore"
              label="Impact Score"
              select
              required
              value={formData.impactScore}
              onChange={handleChange}
              fullWidth
              variant="outlined"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <StarIcon sx={{ color: theme.palette.text.secondary, fontSize: 20 }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '&:hover fieldset': {
                    borderColor: theme.palette.secondary.main,
                  },
                  '&.Mui-focused fieldset': {
                    borderWidth: 2,
                    borderColor: theme.palette.secondary.main,
                  },
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: theme.palette.secondary.main,
                },
              }}
            >
              {Object.values(ImpactScore).map((score) => (
                <MenuItem key={score} value={score}>
                  {score}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>
      </Paper>

      {/* Date Section */}
      <Paper
        elevation={0}
        sx={{
          p: 3,
          mb: 3,
          borderRadius: 2,
          bgcolor: theme.palette.mode === 'dark' 
            ? 'rgba(147, 197, 253, 0.05)' 
            : 'rgba(44, 62, 80, 0.03)',
          border: `1px solid ${theme.palette.mode === 'dark' ? 'rgba(147, 197, 253, 0.2)' : 'rgba(44, 62, 80, 0.1)'}`,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <CalendarIcon sx={{ color: theme.palette.primary.main, mr: 1 }} />
          <Typography
            variant="h6"
            sx={{
              color: theme.palette.primary.main,
              fontWeight: 600,
            }}
          >
            Date Information
          </Typography>
        </Box>
        <Divider sx={{ mb: 3, borderColor: theme.palette.divider }} />

        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <TextField
              id="dateAdded"
              name="dateAdded"
              label="Date Added"
              type="date"
              required
              value={formData.dateAdded}
              onChange={handleChange}
              fullWidth
              variant="outlined"
              InputLabelProps={{
                shrink: true,
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <CalendarIcon sx={{ color: theme.palette.text.secondary, fontSize: 20 }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '&:hover fieldset': {
                    borderColor: theme.palette.primary.main,
                  },
                  '&.Mui-focused fieldset': {
                    borderWidth: 2,
                  },
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: theme.palette.primary.main,
                },
              }}
            />
          </Grid>
        </Grid>
      </Paper>

      {/* Action Buttons */}
      <Box
        sx={{
          display: 'flex',
          gap: 2,
          justifyContent: 'flex-end',
          mt: 4,
          pt: 3,
          borderTop: `1px solid ${theme.palette.divider}`,
        }}
      >
        {onCancel && (
          <Button
            variant="outlined"
            onClick={onCancel}
            disabled={loading}
            size="large"
            sx={{
              minWidth: 120,
              borderColor: theme.palette.secondary.main,
              color: theme.palette.secondary.main,
              '&:hover': {
                borderColor: theme.palette.secondary.dark,
                backgroundColor: theme.palette.mode === 'dark' 
                  ? 'rgba(214, 180, 140, 0.1)' 
                  : 'rgba(139, 111, 78, 0.05)',
              },
            }}
          >
            Cancel
          </Button>
        )}
        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={loading}
          sx={{
            minWidth: 160,
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
            boxShadow: `0 4px 12px ${theme.palette.mode === 'dark' ? 'rgba(147, 197, 253, 0.3)' : 'rgba(44, 62, 80, 0.2)'}`,
            '&:hover': {
              background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`,
              boxShadow: `0 6px 16px ${theme.palette.mode === 'dark' ? 'rgba(147, 197, 253, 0.4)' : 'rgba(44, 62, 80, 0.3)'}`,
              transform: 'translateY(-2px)',
            },
            '&:disabled': {
              background: theme.palette.action.disabledBackground,
            },
            transition: 'all 0.3s ease',
          }}
        >
          {loading ? (isEditMode ? 'Updating Paper...' : 'Adding Paper...') : (isEditMode ? 'Update Paper' : 'Add Paper')}
        </Button>
      </Box>
    </Box>
  );
};

export default AddPaperForm;
