import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import { createError } from './errorHandler';

// Extend Express Request to include user
declare global {
  namespace Express {
    interface Request {
      user?: {
        _id: string;
        username: string;
        email: string;
      };
    }
  }
}

// Authentication middleware - Verify JWT token
export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Get token from header
    let token: string | undefined;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return next(createError('You are not logged in. Please login to get access.', 401));
    }

    // Verify token
    const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
    const decoded = jwt.verify(token, JWT_SECRET) as { id: string };

    // Check if user still exists
    const currentUser = await User.findById(decoded.id).select('-password');

    if (!currentUser) {
      return next(createError('The user belonging to this token no longer exists.', 401));
    }

    // Grant access to protected route
    req.user = {
      _id: currentUser._id.toString(),
      username: currentUser.username,
      email: currentUser.email,
    };

    next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return next(createError('Invalid token. Please login again.', 401));
    }
    if (error instanceof jwt.TokenExpiredError) {
      return next(createError('Your token has expired. Please login again.', 401));
    }
    return next(error);
  }
};

// Authorization middleware - Check user roles (if needed in future)
export const authorize = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    // This can be extended if you add roles to User model
    // For now, just pass through
    next();
  };
};

// Optional authentication - Doesn't fail if no token
export const optionalAuthenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    let token: string | undefined;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (token) {
      const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
      const decoded = jwt.verify(token, JWT_SECRET) as { id: string };
      const currentUser = await User.findById(decoded.id).select('-password');

      if (currentUser) {
        req.user = {
          _id: currentUser._id.toString(),
          username: currentUser.username,
          email: currentUser.email,
        };
      }
    }

    next();
  } catch (error) {
    // If optional auth fails, just continue without user
    next();
  }
};
