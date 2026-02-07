import { httpMethods } from './api-client';
import type {
  SignupRequest,
  SigninRequest,
  AuthResponse,
  User,
  CreatePaperRequest,
  Paper,
  PaperFilters,
  AnalyticsData,
} from '../types';

/**
 * API Client Class
 * Handles all API calls with standardized methods
 */
class APIClient {


  // ==================== Authentication APIs ====================

  /**
   * Sign up a new user
   */
  async signup(data: SignupRequest): Promise<AuthResponse> {
    const response = await httpMethods.post<AuthResponse>('/auth/signup', data);
    if (response.token) {
      localStorage.setItem('auth_token', response.token);
    }
    return response;
  }

  /**
   * Sign in an existing user
   */
  async signin(data: SigninRequest): Promise<AuthResponse> {
    const response = await httpMethods.post<AuthResponse>('/auth/signin', data);
    if (response.token) {
      localStorage.setItem('auth_token', response.token);
    }
    return response;
  }

  /**
   * Get current authenticated user
   */
  async getCurrentUser(): Promise<User> {
    const response = await httpMethods.get<{ status: string; data: { user: User } }>('/auth/me');
    return response.data.user;
  }

  /**
   * Sign out (clear token)
   */
  signout(): void {
    localStorage.removeItem('auth_token');
  }

  // ==================== Paper APIs ====================

  /**
   * Create a new paper
   */
  async createPaper(data: CreatePaperRequest): Promise<Paper> {
    const response = await httpMethods.post<{ status: string; data: { paper: Paper } }>('/papers', data);
    return response.data.paper;
  }

  /**
   * Get all papers with optional filters and pagination
   */
  async getPapers(
    filters?: PaperFilters,
    page = 1,
    limit = 10
  ): Promise<{ papers: Paper[]; total: number; page: number; totalPages: number }> {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });

    if (filters?.readingStage?.length) {
      params.append('readingStage', filters.readingStage.join(','));
    }
    if (filters?.researchDomain?.length) {
      params.append('researchDomain', filters.researchDomain.join(','));
    }
    if (filters?.impactScore?.length) {
      params.append('impactScore', filters.impactScore.join(','));
    }
    if (filters?.dateRange) {
      params.append('dateRange', filters.dateRange);
    }

    const response = await httpMethods.get<{
      status: string;
      results: number;
      total: number;
      page: number;
      totalPages: number;
      data: { papers: Paper[] };
    }>(`/papers?${params.toString()}`);

    // Backend returns total, page, totalPages at root level, papers in data.papers
    return {
      papers: response.data.papers,
      total: response.total,
      page: response.page,
      totalPages: response.totalPages,
    };
  }

  /**
   * Get a paper by ID
   */
  async getPaperById(id: string): Promise<Paper> {
    const response = await httpMethods.get<{ status: string; data: { paper: Paper } }>(`/papers/${id}`);
    return response.data.paper;
  }

  /**
   * Update a paper
   */
  async updatePaper(id: string, data: Partial<CreatePaperRequest>): Promise<Paper> {
    const response = await httpMethods.put<{ status: string; data: { paper: Paper } }>(`/papers/${id}`, data);
    return response.data.paper;
  }

  /**
   * Delete a paper
   */
  async deletePaper(id: string): Promise<void> {
    await httpMethods.delete(`/papers/${id}`);
  }

  // ==================== Analytics APIs ====================

  /**
   * Get analytics data
   */
  async getAnalytics(): Promise<AnalyticsData> {
    const response = await httpMethods.get<{ status: string; data: AnalyticsData }>('/analytics');
    return response.data;
  }
}

// Create and export singleton instance
export const apiClient = new APIClient();
