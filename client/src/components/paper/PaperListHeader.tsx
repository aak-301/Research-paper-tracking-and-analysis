import { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  IconButton,
  InputAdornment,
  Paper as MuiPaper,
  Divider,
  useTheme,
} from '@mui/material';
import { Search, Add, FilterList, Close } from '@mui/icons-material';
import type { PaperFilters } from '../../types';
import PaperFiltersComponent from './PaperFilters';

interface PaperListHeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onAddPaperClick: () => void;
  filters: PaperFilters;
  onFiltersChange: (filters: PaperFilters) => void;
}

const PaperListHeader = ({
  searchQuery,
  onSearchChange,
  onAddPaperClick,
  filters,
  onFiltersChange,
}: PaperListHeaderProps) => {
  const theme = useTheme();
  const [showFilters, setShowFilters] = useState(false);

  const handleToggleFilters = () => {
    setShowFilters(!showFilters);
  };

  const handleCloseFilters = () => {
    setShowFilters(false);
  };

  return (
    <>
      {/* Filter Icon, Search Box, Add Paper Button Row */}
      <Box 
        sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          mb: showFilters ? 2 : 3,
          width: '100%',
          gap: { xs: 1, sm: 2, md: '10vw' },
          flexWrap: { xs: 'nowrap', sm: 'nowrap' },
        }}
      >
        {/* Filter Icon Button */}
        <IconButton
          onClick={handleToggleFilters}
          sx={{
            bgcolor: showFilters 
              ? theme.palette.secondary.main 
              : theme.palette.mode === 'dark' 
                ? 'rgba(214, 180, 140, 0.1)' 
                : 'rgba(139, 111, 78, 0.05)',
            color: showFilters ? 'white' : theme.palette.secondary.main,
            border: `1px solid ${theme.palette.secondary.main}40`,
            '&:hover': {
              bgcolor: showFilters 
                ? theme.palette.secondary.dark 
                : theme.palette.mode === 'dark' 
                  ? 'rgba(214, 180, 140, 0.2)' 
                  : 'rgba(139, 111, 78, 0.1)',
            },
            transition: 'all 0.3s ease',
            flexShrink: 0,
          }}
          aria-label="toggle filters"
        >
          <FilterList />
        </IconButton>

        {/* Search Box */}
        <TextField
          placeholder="Search papers..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search sx={{ color: theme.palette.text.secondary }} />
              </InputAdornment>
            ),
          }}
          sx={{
            flex: 1,
            minWidth: { xs: 120, sm: 200 },
            '& .MuiOutlinedInput-root': {
              '&:hover fieldset': {
                borderColor: theme.palette.primary.main,
              },
              '&.Mui-focused fieldset': {
                borderWidth: 2,
                borderColor: theme.palette.primary.main,
              },
            },
            '& .MuiInputLabel-root.Mui-focused': {
              color: theme.palette.primary.main,
            },
          }}
          size="small"
        />

        {/* Add Paper Button */}
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={onAddPaperClick}
          sx={{
            minWidth: { xs: 'auto', sm: 160 },
            px: { xs: 1.5, sm: 2 },
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
            boxShadow: `0 4px 12px ${theme.palette.mode === 'dark' ? 'rgba(147, 197, 253, 0.3)' : 'rgba(44, 62, 80, 0.2)'}`,
            '&:hover': {
              background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`,
              boxShadow: `0 6px 16px ${theme.palette.mode === 'dark' ? 'rgba(147, 197, 253, 0.4)' : 'rgba(44, 62, 80, 0.3)'}`,
              transform: 'translateY(-2px)',
            },
            transition: 'all 0.3s ease',
            flexShrink: 0,
            '& .MuiButton-startIcon': {
              margin: { xs: 0, sm: '0 8px 0 0' },
            },
          }}
        >
          <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
            Add Paper
          </Box>
        </Button>
      </Box>

      {/* Filter Box - Collapsible */}
      {showFilters && (
        <MuiPaper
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
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <FilterList sx={{ color: theme.palette.secondary.main, mr: 1 }} />
              <Box
                component="h6"
                sx={{
                  color: theme.palette.secondary.main,
                  fontWeight: 600,
                  fontSize: '1.25rem',
                  m: 0,
                }}
              >
                Filter Papers
              </Box>
            </Box>
            <IconButton
              onClick={handleCloseFilters}
              size="small"
              sx={{
                color: theme.palette.text.secondary,
                '&:hover': {
                  bgcolor: theme.palette.mode === 'dark' 
                    ? 'rgba(239, 68, 68, 0.1)' 
                    : 'rgba(220, 38, 38, 0.05)',
                  color: theme.palette.error.main,
                },
              }}
              aria-label="close filters"
            >
              <Close />
            </IconButton>
          </Box>
          <Divider sx={{ mb: 3, borderColor: theme.palette.divider }} />

          <PaperFiltersComponent filters={filters} onFiltersChange={onFiltersChange} />
        </MuiPaper>
      )}
    </>
  );
};

export default PaperListHeader;
