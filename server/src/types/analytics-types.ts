// Funnel chart data point
export interface FunnelDataPoint {
  stage: string;
  count: number;
}

// Scatter plot data point
export interface ScatterDataPoint {
  citationCount: number;
  impactScore: string;
  paperTitle: string;
}

// Stacked bar chart data structure
export interface StackedBarDataPoint {
  domain: string;
  stages: {
    stage: string;
    count: number;
  }[];
}

// Summary statistics
export interface SummaryStats {
  papersByStage: { [key: string]: number };
  averageCitationsPerDomain: { [key: string]: number };
  completionRate: number; // Percentage (0-100)
}

// Complete analytics data response
export interface AnalyticsData {
  funnelData: FunnelDataPoint[];
  scatterData: ScatterDataPoint[];
  stackedBarData: StackedBarDataPoint[];
  summary: SummaryStats;
}

// Analytics query parameters
export interface AnalyticsQuery {
  userId: string;
}
