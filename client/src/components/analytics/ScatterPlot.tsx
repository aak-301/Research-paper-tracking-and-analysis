import { Box, Typography, Paper, useTheme } from '@mui/material';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';

interface ScatterPlotProps {
  data: { citationCount: number; impactScore: string; paperTitle: string }[];
}

const ScatterPlot = ({ data }: ScatterPlotProps) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  // Group data by impact score
  const impactScores = ['High Impact', 'Medium Impact', 'Low Impact', 'Unknown'];
  const colors: { [key: string]: string } = {
    'High Impact': isDark ? '#22C55E' : '#16A34A', // Success green
    'Medium Impact': isDark ? '#F59E0B' : '#D97706', // Warning orange
    'Low Impact': isDark ? '#EF4444' : '#DC2626', // Error red
    'Unknown': isDark ? '#9CA3AF' : '#6B7280', // Gray
  };

  const groupedData = impactScores.map((score) => ({
    impactScore: score,
    data: data.filter((item) => item.impactScore === score),
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <Box
          sx={{
            bgcolor: isDark ? theme.palette.background.default : theme.palette.background.paper,
            border: `1px solid ${theme.palette.divider}`,
            borderRadius: 1,
            p: 1.5,
            boxShadow: theme.shadows[3],
          }}
        >
          <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5, color: 'text.primary' }}>
            {data.paperTitle}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Citations: {data.citationCount}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Impact: {data.impactScore}
          </Typography>
        </Box>
      );
    }
    return null;
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 2,
        bgcolor: 'background.paper',
        border: `1px solid ${theme.palette.divider}`,
        height: '100%',
      }}
    >
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: 'text.primary', mb: 3 }}>
        Citation Count vs Impact Score
      </Typography>
      <ResponsiveContainer width="100%" height={400}>
        <ScatterChart
          margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} />
          <XAxis
            type="number"
            dataKey="citationCount"
            name="Citation Count"
            label={{ value: 'Citation Count', position: 'insideBottom', offset: -5, style: { fill: theme.palette.text.secondary } }}
            stroke={theme.palette.text.secondary}
            style={{ fontSize: '0.875rem' }}
          />
          <YAxis
            type="number"
            dataKey="y"
            name="Papers"
            label={{ value: 'Papers', angle: -90, position: 'insideLeft', style: { fill: theme.palette.text.secondary } }}
            stroke={theme.palette.text.secondary}
            style={{ fontSize: '0.875rem' }}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
          <Legend
            wrapperStyle={{ color: theme.palette.text.primary }}
          />
          {groupedData.map((group) => (
            <Scatter
              key={group.impactScore}
              name={group.impactScore}
              data={group.data.map((item, idx) => ({
                citationCount: item.citationCount,
                paperTitle: item.paperTitle,
                impactScore: item.impactScore,
                y: idx % 10, // Spread points vertically for better visibility
              }))}
              fill={colors[group.impactScore]}
            >
              {group.data.map((_, idx) => (
                <Cell
                  key={`cell-${idx}`}
                  fill={colors[group.impactScore]}
                />
              ))}
            </Scatter>
          ))}
        </ScatterChart>
      </ResponsiveContainer>
    </Paper>
  );
};

export default ScatterPlot;
