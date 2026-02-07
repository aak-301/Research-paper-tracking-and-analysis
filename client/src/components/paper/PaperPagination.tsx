import { Box, TextField, Typography, Pagination, useTheme } from '@mui/material';

interface PaperPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const PaperPagination = ({ currentPage, totalPages, onPageChange }: PaperPaginationProps) => {
  const theme = useTheme();

  const handlePaginationChange = (_event: React.ChangeEvent<unknown>, page: number) => {
    onPageChange(page);
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const page = parseInt(e.target.value, 10);
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (totalPages <= 1) {
    return null;
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 4, gap: 2, px: { xs: 2, sm: 0 } }}>
      <Pagination
        count={totalPages}
        page={currentPage}
        onChange={handlePaginationChange}
        color="primary"
        size="medium"
        showFirstButton
        showLastButton
        sx={{
          '& .MuiPaginationItem-root': {
            color: theme.palette.text.primary,
            fontSize: { xs: '0.75rem', sm: '0.875rem', md: '1rem' },
            minWidth: { xs: 32, sm: 36, md: 40 },
            height: { xs: 32, sm: 36, md: 40 },
            '&.Mui-selected': {
              background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
              color: 'white',
              '&:hover': {
                background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`,
              },
            },
            '&:hover': {
              bgcolor: theme.palette.mode === 'dark' 
                ? 'rgba(147, 197, 253, 0.1)' 
                : 'rgba(44, 62, 80, 0.05)',
            },
          },
          '& .MuiPaginationItem-icon': {
            fontSize: { xs: '1.25rem', sm: '1.5rem', md: '1.75rem' },
          },
        }}
      />
      
      {/* Page Number Input */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', justifyContent: 'center' }}>
        <Typography variant="body2" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' } }}>
          Go to page:
        </Typography>
        <TextField
          type="number"
          value={currentPage}
          onChange={handleInputChange}
          inputProps={{
            min: 1,
            max: totalPages,
            style: { textAlign: 'center', width: 60 },
          }}
          size="small"
          sx={{
            '& .MuiOutlinedInput-root': {
              width: 80,
              '&:hover fieldset': {
                borderColor: theme.palette.primary.main,
              },
              '&.Mui-focused fieldset': {
                borderWidth: 2,
                borderColor: theme.palette.primary.main,
              },
            },
          }}
        />
        <Typography variant="body2" color="text.secondary">
          of {totalPages}
        </Typography>
      </Box>
    </Box>
  );
};

export default PaperPagination;
