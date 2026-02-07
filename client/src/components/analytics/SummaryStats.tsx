import { Box, Typography, Paper, Grid, useTheme, Divider } from '@mui/material';
import { TrendingUp, Domain, CheckCircle } from '@mui/icons-material';

interface SummaryStatsProps {
  papersByStage: { [key: string]: number };
  averageCitationsPerDomain: { [key: string]: number };
  completionRate: number;
}

const SummaryStats = ({
  papersByStage,
  averageCitationsPerDomain,
  completionRate,
}: SummaryStatsProps) => {
  const theme = useTheme();

  // Calculate total papers
  const totalPapers = Object.values(papersByStage).reduce((sum, count) => sum + count, 0);

  // Filter out domains with 0 average citations
  const domainsWithCitations = Object.entries(averageCitationsPerDomain)
    .filter(([_, avg]) => avg > 0)
    .sort((a, b) => b[1] - a[1]);

  return (
    <Grid container spacing={3}>
      {/* Papers by Stage */}
      <Grid item xs={12} md={4}>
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
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <CheckCircle sx={{ color: theme.palette.primary.main, mr: 1, fontSize: 28 }} />
            <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary' }}>
              Papers by Stage
            </Typography>
          </Box>
          <Divider sx={{ mb: 2 }} />
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            {Object.entries(papersByStage)
              .filter(([_, count]) => count > 0)
              .map(([stage, count]) => (
                <Box
                  key={stage}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    p: 1.5,
                    borderRadius: 1,
                    bgcolor: theme.palette.mode === 'dark' 
                      ? 'rgba(147, 197, 253, 0.05)' 
                      : 'rgba(44, 62, 80, 0.03)',
                  }}
                >
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {stage}
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600, color: 'text.primary' }}>
                    {count}
                  </Typography>
                </Box>
              ))}
          </Box>
          <Box sx={{ mt: 2, pt: 2, borderTop: `1px solid ${theme.palette.divider}` }}>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Total Papers: <strong style={{ color: theme.palette.text.primary }}>{totalPapers}</strong>
            </Typography>
          </Box>
        </Paper>
      </Grid>

      {/* Average Citations per Domain */}
      <Grid item xs={12} md={4}>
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
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Domain sx={{ color: theme.palette.secondary.main, mr: 1, fontSize: 28 }} />
            <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary' }}>
              Avg Citations per Domain
            </Typography>
          </Box>
          <Divider sx={{ mb: 2 }} />
          {domainsWithCitations.length > 0 ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {domainsWithCitations.map(([domain, avg]) => (
                <Box
                  key={domain}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    p: 1.5,
                    borderRadius: 1,
                    bgcolor: theme.palette.mode === 'dark' 
                      ? 'rgba(214, 180, 140, 0.05)' 
                      : 'rgba(139, 111, 78, 0.03)',
                  }}
                >
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {domain}
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600, color: 'text.primary' }}>
                    {avg.toFixed(1)}
                  </Typography>
                </Box>
              ))}
            </Box>
          ) : (
            <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center', py: 4 }}>
              No citation data available
            </Typography>
          )}
        </Paper>
      </Grid>

      {/* Completion Rate */}
      <Grid item xs={12} md={4}>
        <Paper
          elevation={0}
          sx={{
            p: 3,
            borderRadius: 2,
            bgcolor: 'background.paper',
            border: `1px solid ${theme.palette.divider}`,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <TrendingUp sx={{ color: theme.palette.success.main, mr: 1, fontSize: 28 }} />
            <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary' }}>
              Completion Rate
            </Typography>
          </Box>
          <Divider sx={{ width: '100%', mb: 3 }} />
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              width: '100%',
            }}
          >
            <Typography
              variant="h2"
              sx={{
                fontWeight: 'bold',
                color: theme.palette.success.main,
                mb: 1,
              }}
            >
              {completionRate.toFixed(1)}%
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center' }}>
              Papers fully read out of total papers
            </Typography>
          </Box>
        </Paper>
      </Grid>
    </Grid>
  );
};

export default SummaryStats;
