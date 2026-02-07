import { IPaper } from '../models/Paper';
import { ResearchDomain, ReadingStage, ImpactScore } from '../helpers/constants';

// Re-export model types and enums
export type { IPaper };
export { ResearchDomain, ReadingStage, ImpactScore };

// Create paper request type
export interface CreatePaperRequest {
  paperTitle: string;
  firstAuthorName: string;
  researchDomain: string;
  readingStage: string;
  citationCount: number;
  impactScore: string;
  dateAdded: string; // ISO date string from frontend
  url?: string;
}

// Update paper request type
export interface UpdatePaperRequest extends Partial<CreatePaperRequest> {
  _id: string;
}

// Paper filters type
export interface PaperFilters {
  readingStage?: string[];
  researchDomain?: string[];
  impactScore?: string[];
  dateRange?: 'This Week' | 'This Month' | 'Last 3 Months' | 'All time';
}

// Paper response type (for API responses)
export interface PaperResponse extends Omit<IPaper, 'userId' | '_id'> {
  userId: string; // Convert ObjectId to string for JSON response
  _id: string; // Convert ObjectId to string for JSON response
}

// Query parameters for getting papers
export interface GetPapersQuery {
  userId: string;
  filters?: PaperFilters;
  page?: number;
  limit?: number;
}
