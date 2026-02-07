// User types
export interface User {
  _id: string;
  username: string;
  email: string;
  name?: string;
  createdAt: string;
  updatedAt: string;
}

// Auth types
export interface SignupRequest {
  username: string;
  email: string;
  password: string;
  name?: string;
}

export interface SigninRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  status: string;
  token: string;
  data: {
    user: User;
  };
}

// Paper types
export interface Paper {
  _id: string;
  userId: string;
  paperTitle: string;
  firstAuthorName: string;
  researchDomain: string;
  readingStage: string;
  citationCount: number;
  impactScore: string;
  dateAdded: string;
  url?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePaperRequest {
  paperTitle: string;
  firstAuthorName: string;
  researchDomain: string;
  readingStage: string;
  citationCount: number;
  impactScore: string;
  dateAdded: string;
  url?: string;
}

export interface PaperFilters {
  readingStage?: string[];
  researchDomain?: string[];
  impactScore?: string[];
  dateRange?: 'This Week' | 'This Month' | 'Last 3 Months' | 'All time';
}

// Analytics types
export interface AnalyticsData {
  funnelData: { stage: string; count: number }[];
  scatterData: { citationCount: number; impactScore: string; paperTitle: string }[];
  stackedBarData: { domain: string; stages: { stage: string; count: number }[] }[];
  summary: {
    papersByStage: { [key: string]: number };
    averageCitationsPerDomain: { [key: string]: number };
    completionRate: number;
  };
}

// Re-export constants from helpers
export {
  ResearchDomain,
  ReadingStage,
  ImpactScore,
  DateRangeOptions,
  type ResearchDomainType,
  type ReadingStageType,
  type ImpactScoreType,
  type DateRangeType,
} from '../helpers/constants';
