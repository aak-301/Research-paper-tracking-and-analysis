import {
  Box,
  MenuItem,
  Chip,
  FormControl,
  InputLabel,
  Select,
  OutlinedInput,
  SelectChangeEvent,
  useTheme,
} from '@mui/material';
import type { PaperFilters as PaperFiltersType } from '../../types';
import { ResearchDomain, ReadingStage, ImpactScore, DateRangeOptions } from '../../helpers/constants';

interface PaperFiltersProps {
  filters: PaperFiltersType;
  onFiltersChange: (filters: PaperFiltersType) => void;
}

const PaperFilters = ({ filters, onFiltersChange }: PaperFiltersProps) => {
  const theme = useTheme();

  const handleResearchDomainChange = (event: SelectChangeEvent<string[]>) => {
    const value = event.target.value;
    onFiltersChange({
      ...filters,
      researchDomain: typeof value === 'string' ? value.split(',') : value,
    });
  };

  const handleReadingStageChange = (event: SelectChangeEvent<string[]>) => {
    const value = event.target.value;
    onFiltersChange({
      ...filters,
      readingStage: typeof value === 'string' ? value.split(',') : value,
    });
  };

  const handleImpactScoreChange = (event: SelectChangeEvent<string[]>) => {
    const value = event.target.value;
    onFiltersChange({
      ...filters,
      impactScore: typeof value === 'string' ? value.split(',') : value,
    });
  };

  const handleDateRangeChange = (event: SelectChangeEvent<string>) => {
    onFiltersChange({
      ...filters,
      dateRange: event.target.value as PaperFiltersType['dateRange'],
    });
  };

  const handleClearAll = () => {
    onFiltersChange({
      researchDomain: [],
      readingStage: [],
      impactScore: [],
      dateRange: 'All time',
    });
  };

  const hasActiveFilters =
    (filters.researchDomain?.length ?? 0) > 0 ||
    (filters.readingStage?.length ?? 0) > 0 ||
    (filters.impactScore?.length ?? 0) > 0 ||
    (filters.dateRange && filters.dateRange !== 'All time');

  return (
    <Box>
      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
        <FormControl 
          sx={{ 
            minWidth: 180,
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
          size="small"
        >
          <InputLabel>Research Domain</InputLabel>
          <Select
            multiple
            value={filters.researchDomain || []}
            onChange={handleResearchDomainChange}
            input={<OutlinedInput label="Research Domain" />}
            renderValue={(selected) => (
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                {selected.map((value) => (
                  <Chip 
                    key={value} 
                    label={value} 
                    size="small"
                    sx={{
                      bgcolor: theme.palette.mode === 'dark' 
                        ? 'rgba(214, 180, 140, 0.2)' 
                        : 'rgba(139, 111, 78, 0.1)',
                      color: theme.palette.secondary.main,
                      border: `1px solid ${theme.palette.secondary.main}33`,
                    }}
                  />
                ))}
              </Box>
            )}
          >
            {Object.values(ResearchDomain).map((domain) => (
              <MenuItem key={domain} value={domain}>
                {domain}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl 
          sx={{ 
            minWidth: 180,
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
          size="small"
        >
          <InputLabel>Reading Stage</InputLabel>
          <Select
            multiple
            value={filters.readingStage || []}
            onChange={handleReadingStageChange}
            input={<OutlinedInput label="Reading Stage" />}
            renderValue={(selected) => (
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                {selected.map((value) => (
                  <Chip 
                    key={value} 
                    label={value} 
                    size="small"
                    sx={{
                      bgcolor: theme.palette.mode === 'dark' 
                        ? 'rgba(214, 180, 140, 0.2)' 
                        : 'rgba(139, 111, 78, 0.1)',
                      color: theme.palette.secondary.main,
                      border: `1px solid ${theme.palette.secondary.main}33`,
                    }}
                  />
                ))}
              </Box>
            )}
          >
            {Object.values(ReadingStage).map((stage) => (
              <MenuItem key={stage} value={stage}>
                {stage}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl 
          sx={{ 
            minWidth: 180,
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
          size="small"
        >
          <InputLabel>Impact Score</InputLabel>
          <Select
            multiple
            value={filters.impactScore || []}
            onChange={handleImpactScoreChange}
            input={<OutlinedInput label="Impact Score" />}
            renderValue={(selected) => (
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                {selected.map((value) => (
                  <Chip 
                    key={value} 
                    label={value} 
                    size="small"
                    sx={{
                      bgcolor: theme.palette.mode === 'dark' 
                        ? 'rgba(214, 180, 140, 0.2)' 
                        : 'rgba(139, 111, 78, 0.1)',
                      color: theme.palette.secondary.main,
                      border: `1px solid ${theme.palette.secondary.main}33`,
                    }}
                  />
                ))}
              </Box>
            )}
          >
            {Object.values(ImpactScore).map((score) => (
              <MenuItem key={score} value={score}>
                {score}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl 
          sx={{ 
            minWidth: 150,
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
          size="small"
        >
          <InputLabel>Date Range</InputLabel>
          <Select
            value={filters.dateRange || 'All time'}
            onChange={handleDateRangeChange}
            input={<OutlinedInput label="Date Range" />}
          >
            {Object.values(DateRangeOptions).map((range) => (
              <MenuItem key={range} value={range}>
                {range}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {hasActiveFilters && (
          <Chip
            label="Clear All"
            onDelete={handleClearAll}
            onClick={handleClearAll}
            variant="outlined"
            sx={{ 
              height: 40,
              borderColor: theme.palette.error.main,
              color: theme.palette.error.main,
              '&:hover': {
                bgcolor: theme.palette.mode === 'dark' 
                  ? 'rgba(239, 68, 68, 0.1)' 
                  : 'rgba(220, 38, 38, 0.05)',
              },
              '& .MuiChip-deleteIcon': {
                color: theme.palette.error.main,
              },
            }}
          />
        )}
      </Box>
    </Box>
  );
};

export default PaperFilters;
