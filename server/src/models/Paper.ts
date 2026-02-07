import mongoose, { Document, Schema } from 'mongoose';
import { ResearchDomain, ReadingStage, ImpactScore } from '../helpers/constants';

// Re-export constants for backward compatibility
export { ResearchDomain, ReadingStage, ImpactScore };

// Interface for Paper document
export interface IPaper extends Document {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  paperTitle: string;
  firstAuthorName: string;
  researchDomain: string;
  readingStage: string;
  citationCount: number;
  impactScore: string;
  dateAdded: Date;
  url?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Paper Schema
const paperSchema = new Schema<IPaper>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
    },
    paperTitle: {
      type: String,
      required: [true, 'Paper title is required'],
      trim: true,
      maxlength: [500, 'Paper title cannot exceed 500 characters'],
    },
    firstAuthorName: {
      type: String,
      required: [true, 'First author name is required'],
      trim: true,
      maxlength: [200, 'Author name cannot exceed 200 characters'],
    },
    researchDomain: {
      type: String,
      required: [true, 'Research domain is required'],
      enum: {
        values: Object.values(ResearchDomain),
        message: 'Invalid research domain',
      },
    },
    readingStage: {
      type: String,
      required: [true, 'Reading stage is required'],
      enum: {
        values: Object.values(ReadingStage),
        message: 'Invalid reading stage',
      },
    },
    citationCount: {
      type: Number,
      required: [true, 'Citation count is required'],
      min: [0, 'Citation count cannot be negative'],
      default: 0,
    },
    impactScore: {
      type: String,
      required: [true, 'Impact score is required'],
      enum: {
        values: Object.values(ImpactScore),
        message: 'Invalid impact score',
      },
    },
    dateAdded: {
      type: Date,
      required: [true, 'Date added is required'],
    },
    url: {
      type: String,
      trim: true,
      maxlength: [1000, 'URL cannot exceed 1000 characters'],
      validate: {
        validator: function(v: string) {
          // Allow empty string or valid URL
          if (!v || v === '') return true;
          try {
            new URL(v);
            return true;
          } catch {
            return false;
          }
        },
        message: 'Please provide a valid URL',
      },
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  }
);

// Index for faster queries (userId + dateAdded for filtering)
paperSchema.index({ userId: 1, dateAdded: -1 });
paperSchema.index({ userId: 1, researchDomain: 1 });
paperSchema.index({ userId: 1, readingStage: 1 });
paperSchema.index({ userId: 1, impactScore: 1 });

// Create and export Paper model
const Paper = mongoose.model<IPaper>('Paper', paperSchema);
export default Paper;
