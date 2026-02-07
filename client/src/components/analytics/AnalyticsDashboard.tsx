import { Box, Typography, Grid } from '@mui/material';
import FunnelChart from './FunnelChart';
import ScatterPlot from './ScatterPlot';
import StackedBarChart from './StackedBarChart';
import SummaryStats from './SummaryStats';
import type { AnalyticsData } from '../../types';

interface AnalyticsDashboardProps {
  data: AnalyticsData;
}

const AnalyticsDashboard = ({ data }: AnalyticsDashboardProps) => {
  return (
    <Box sx={{ width: '100%' }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', color: 'text.primary', mb: 1 }}>
          Reading Analytics Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Insights into your research paper reading progress and patterns
        </Typography>
      </Box>

      {/* Summary Stats */}
      <Box sx={{ mb: 4 }}>
        <SummaryStats
          papersByStage={data.summary.papersByStage}
          averageCitationsPerDomain={data.summary.averageCitationsPerDomain}
          completionRate={data.summary.completionRate}
        />
      </Box>

      {/* Charts Grid */}
      <Grid container spacing={3}>
        {/* Funnel Chart */}
        <Grid item xs={12} lg={6}>
          <FunnelChart data={data.funnelData} />
        </Grid>

        {/* Scatter Plot */}
        <Grid item xs={12} lg={6}>
          <ScatterPlot data={data.scatterData} />
        </Grid>

        {/* Stacked Bar Chart - Full Width */}
        <Grid item xs={12}>
          <StackedBarChart data={data.stackedBarData} />
        </Grid>
      </Grid>
    </Box>
  );
};

export default AnalyticsDashboard;
