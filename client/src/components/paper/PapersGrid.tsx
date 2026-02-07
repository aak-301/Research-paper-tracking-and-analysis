import { Typography, Grid } from '@mui/material';
import type { Paper } from '../../types';
import PaperCard from './PaperCard';

interface PapersGridProps {
  papers: Paper[];
  totalPapers: number;
  searchQuery: string;
  onPaperClick: (paper: Paper) => void;
}

const PapersGrid = ({ papers, totalPapers, searchQuery, onPaperClick }: PapersGridProps) => {
  return (
    <>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Showing {papers.length} of {totalPapers} {totalPapers === 1 ? 'paper' : 'papers'}
        {searchQuery && ` (filtered by search)`}
      </Typography>
      <Grid container spacing={{ xs: 2, sm: 3 }}>
        {papers.map((paper) => (
          <Grid item xs={6} sm={4} md={3} lg={2.4} key={paper._id}>
            <PaperCard paper={paper} onClick={() => onPaperClick(paper)} />
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default PapersGrid;
