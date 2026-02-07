import { Request, Response, NextFunction } from 'express';
import Paper from '../models/Paper';
import { asyncHandler, createError } from '../middleware/errorHandler';
import { AnalyticsData, FunnelDataPoint, ScatterDataPoint, StackedBarDataPoint, SummaryStats } from '../types/analytics-types';
import { ReadingStage, ResearchDomain } from '../helpers/constants';

// Get analytics data
export const getAnalytics = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const userId = req.user?._id;
  
  if (!userId) {
    return next(createError('User ID is required', 400));
  }

  // Get all papers for the user
  const papers = await Paper.find({ userId });

  if (!papers || papers.length === 0) {
    return res.status(200).json({
      status: 'success',
      data: {
        funnelData: [],
        scatterData: [],
        stackedBarData: [],
        summary: {
          papersByStage: {},
          averageCitationsPerDomain: {},
          completionRate: 0,
        },
      },
    });
  }

  // 1. Funnel Chart Data - Count papers by reading stage
  const funnelData: FunnelDataPoint[] = Object.values(ReadingStage).map((stage) => {
    const count = papers.filter((paper) => paper.readingStage === stage).length;
    return { stage, count };
  });

  // 2. Scatter Plot Data - Citation count grouped by impact score
  const scatterData: ScatterDataPoint[] = papers.map((paper) => ({
    citationCount: paper.citationCount,
    impactScore: paper.impactScore,
    paperTitle: paper.paperTitle,
  }));

  // 3. Stacked Bar Chart Data - Papers by domain and reading stage
  const stackedBarData: StackedBarDataPoint[] = Object.values(ResearchDomain).map((domain) => {
    const domainPapers = papers.filter((paper) => paper.researchDomain === domain);
    const stages = Object.values(ReadingStage).map((stage) => {
      const count = domainPapers.filter((paper) => paper.readingStage === stage).length;
      return { stage, count };
    });

    return {
      domain,
      stages,
    };
  });

  // 4. Summary Statistics
  // Papers by reading stage
  const papersByStage: { [key: string]: number } = {};
  Object.values(ReadingStage).forEach((stage) => {
    papersByStage[stage] = papers.filter((paper) => paper.readingStage === stage).length;
  });

  // Average citations per domain
  const averageCitationsPerDomain: { [key: string]: number } = {};
  Object.values(ResearchDomain).forEach((domain) => {
    const domainPapers = papers.filter((paper) => paper.researchDomain === domain);
    if (domainPapers.length > 0) {
      const totalCitations = domainPapers.reduce((sum, paper) => sum + paper.citationCount, 0);
      averageCitationsPerDomain[domain] = totalCitations / domainPapers.length;
    } else {
      averageCitationsPerDomain[domain] = 0;
    }
  });

  // Completion rate (Fully Read / Total) * 100
  const fullyReadCount = papersByStage[ReadingStage.FULLY_READ] || 0;
  const totalPapers = papers.length;
  const completionRate = totalPapers > 0 ? (fullyReadCount / totalPapers) * 100 : 0;

  const summary: SummaryStats = {
    papersByStage,
    averageCitationsPerDomain,
    completionRate: Math.round(completionRate * 100) / 100, // Round to 2 decimal places
  };

  const analyticsData: AnalyticsData = {
    funnelData,
    scatterData,
    stackedBarData,
    summary,
  };

  res.status(200).json({
    status: 'success',
    data: analyticsData,
  });
});

export default {
  getAnalytics,
};
