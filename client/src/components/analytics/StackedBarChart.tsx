import { Box, Typography, Paper, useTheme } from '@mui/material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface StackedBarChartProps {
  data: { domain: string; stages: { stage: string; count: number }[] }[];
}

const StackedBarChart = ({ data }: StackedBarChartProps) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  // Get all unique stages
  const allStages = Array.from(
    new Set(data.flatMap((item) => item.stages.map((s) => s.stage)))
  );

  // Generate colors for each stage
  const stageColors: { [key: string]: string } = {};
  allStages.forEach((stage, index) => {
    const hue = (index * 360) / allStages.length;
    stageColors[stage] = isDark
      ? `hsl(${hue}, 70%, 60%)`
      : `hsl(${hue}, 70%, 50%)`;
  });

  // Transform data for Recharts (stacked bar chart expects specific format)
  const chartData = data.map((item) => {
    const domainData: any = { domain: item.domain };
    item.stages.forEach((stage) => {
      domainData[stage.stage] = stage.count;
    });
    return domainData;
  });

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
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
          <Typography variant="body2" sx={{ fontWeight: 600, mb: 1, color: 'text.primary' }}>
            {label}
          </Typography>
          {payload.map((entry: any, index: number) => (
            <Typography key={index} variant="body2" sx={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </Typography>
          ))}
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
        Papers by Domain and Reading Stage
      </Typography>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart
          data={chartData}
          margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} />
          <XAxis
            dataKey="domain"
            angle={-45}
            textAnchor="end"
            height={100}
            stroke={theme.palette.text.secondary}
            style={{ fontSize: '0.875rem' }}
          />
          <YAxis
            stroke={theme.palette.text.secondary}
            style={{ fontSize: '0.875rem' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ color: theme.palette.text.primary }}
          />
          {allStages.map((stage) => (
            <Bar
              key={stage}
              dataKey={stage}
              stackId="a"
              fill={stageColors[stage]}
              name={stage}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </Paper>
  );
};

export default StackedBarChart;
