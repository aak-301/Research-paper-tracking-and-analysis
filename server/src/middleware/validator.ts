import { Request, Response, NextFunction } from 'express';
import { createError } from './errorHandler';

// Validation middleware helper
export const validate = (schema: any) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const errors = error.details.map((detail: any) => detail.message);
      const err = createError(`Validation error: ${errors.join('. ')}`, 400);
      return next(err);
    }

    next();
  };
};

// Check if required fields are present
export const requireFields = (fields: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const missingFields: string[] = [];

    fields.forEach((field) => {
      if (!req.body[field]) {
        missingFields.push(field);
      }
    });

    if (missingFields.length > 0) {
      const err = createError(
        `Missing required fields: ${missingFields.join(', ')}`,
        400
      );
      return next(err);
    }

    next();
  };
};
