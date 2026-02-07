import { Request, Response, NextFunction } from 'express';
import Paper from '../models/Paper';
import { asyncHandler, createError } from '../middleware/errorHandler';
import { CreatePaperRequest, UpdatePaperRequest, PaperFilters } from '../types/paper-types';
import { ReadingStage } from '../helpers/constants';

// Create a new paper
export const createPaper = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const userId = req.user?._id;
  
  if (!userId) {
    return next(createError('User ID is required', 400));
  }

  const paperData: CreatePaperRequest = req.body;

  // Convert dateAdded string to Date
  const paper = await Paper.create({
    ...paperData,
    userId,
    dateAdded: new Date(paperData.dateAdded),
  });

  res.status(201).json({
    status: 'success',
    data: {
      paper: {
        _id: paper._id.toString(),
        userId: paper.userId.toString(),
        paperTitle: paper.paperTitle,
        firstAuthorName: paper.firstAuthorName,
        researchDomain: paper.researchDomain,
        readingStage: paper.readingStage,
        citationCount: paper.citationCount,
        impactScore: paper.impactScore,
        dateAdded: paper.dateAdded,
        url: paper.url,
        createdAt: paper.createdAt,
        updatedAt: paper.updatedAt,
      },
    },
  });
});

// Get all papers with filters
export const getPapers = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const userId = req.user?._id;
  
  if (!userId) {
    return next(createError('User ID is required', 400));
  }

  const filters: PaperFilters = {
    readingStage: req.query.readingStage ? (req.query.readingStage as string).split(',') : undefined,
    researchDomain: req.query.researchDomain ? (req.query.researchDomain as string).split(',') : undefined,
    impactScore: req.query.impactScore ? (req.query.impactScore as string).split(',') : undefined,
    dateRange: req.query.dateRange as PaperFilters['dateRange'] || 'All time',
  };

  // Build query
  const query: any = { userId };

  if (filters.readingStage && filters.readingStage.length > 0) {
    query.readingStage = { $in: filters.readingStage };
  }

  if (filters.researchDomain && filters.researchDomain.length > 0) {
    query.researchDomain = { $in: filters.researchDomain };
  }

  if (filters.impactScore && filters.impactScore.length > 0) {
    query.impactScore = { $in: filters.impactScore };
  }

  // Date range filter
  if (filters.dateRange && filters.dateRange !== 'All time') {
    const now = new Date();
    let startDate: Date;

    switch (filters.dateRange) {
      case 'This Week':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'This Month':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      case 'Last 3 Months':
        startDate = new Date(now.getFullYear(), now.getMonth() - 3, now.getDate());
        break;
      default:
        startDate = new Date(0);
    }

    query.dateAdded = { $gte: startDate };
  }

  // Pagination
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const skip = (page - 1) * limit;

  // Execute query
  const papers = await Paper.find(query)
    .sort({ dateAdded: -1 })
    .skip(skip)
    .limit(limit);

  const total = await Paper.countDocuments(query);

  res.status(200).json({
    status: 'success',
    results: papers.length,
    total,
    page,
    totalPages: Math.ceil(total / limit),
    data: {
      papers: papers.map((paper) => ({
        _id: paper._id.toString(),
        userId: paper.userId.toString(),
        paperTitle: paper.paperTitle,
        firstAuthorName: paper.firstAuthorName,
        researchDomain: paper.researchDomain,
        readingStage: paper.readingStage,
        citationCount: paper.citationCount,
        impactScore: paper.impactScore,
        dateAdded: paper.dateAdded,
        url: paper.url,
        createdAt: paper.createdAt,
        updatedAt: paper.updatedAt,
      })),
    },
  });
});

// Get a single paper by ID
export const getPaperById = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const userId = req.user?._id;
  const paperId = req.params.id;

  if (!userId) {
    return next(createError('User ID is required', 400));
  }

  const paper = await Paper.findOne({ _id: paperId, userId });

  if (!paper) {
    return next(createError('Paper not found', 404));
  }

  res.status(200).json({
    status: 'success',
    data: {
      paper: {
        _id: paper._id.toString(),
        userId: paper.userId.toString(),
        paperTitle: paper.paperTitle,
        firstAuthorName: paper.firstAuthorName,
        researchDomain: paper.researchDomain,
        readingStage: paper.readingStage,
        citationCount: paper.citationCount,
        impactScore: paper.impactScore,
        dateAdded: paper.dateAdded,
        url: paper.url,
        createdAt: paper.createdAt,
        updatedAt: paper.updatedAt,
      },
    },
  });
});

// Update a paper by ID
export const updatePaper = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const userId = req.user?._id;
  const paperId = req.params.id;

  if (!userId) {
    return next(createError('User ID is required', 400));
  }

  const updateData: Partial<CreatePaperRequest> = req.body;

  // Convert dateAdded string to Date if provided
  if (updateData.dateAdded) {
    updateData.dateAdded = new Date(updateData.dateAdded) as any;
  }

  const paper = await Paper.findOneAndUpdate(
    { _id: paperId, userId },
    updateData,
    { new: true, runValidators: true }
  );

  if (!paper) {
    return next(createError('Paper not found', 404));
  }

  res.status(200).json({
    status: 'success',
    data: {
      paper: {
        _id: paper._id.toString(),
        userId: paper.userId.toString(),
        paperTitle: paper.paperTitle,
        firstAuthorName: paper.firstAuthorName,
        researchDomain: paper.researchDomain,
        readingStage: paper.readingStage,
        citationCount: paper.citationCount,
        impactScore: paper.impactScore,
        dateAdded: paper.dateAdded,
        url: paper.url,
        createdAt: paper.createdAt,
        updatedAt: paper.updatedAt,
      },
    },
  });
});

// Delete a paper by ID
export const deletePaper = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const userId = req.user?._id;
  const paperId = req.params.id;

  if (!userId) {
    return next(createError('User ID is required', 400));
  }

  const paper = await Paper.findOneAndDelete({ _id: paperId, userId });

  if (!paper) {
    return next(createError('Paper not found', 404));
  }

  res.status(204).json({
    status: 'success',
    data: null,
  });
});

export default {
  createPaper,
  getPapers,
  getPaperById,
  updatePaper,
  deletePaper,
};
