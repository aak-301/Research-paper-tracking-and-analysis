import { Request, Response, NextFunction } from 'express';
import jwt, { SignOptions } from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import User from '../models/User';
import { asyncHandler, createError } from '../middleware/errorHandler';
import { SignupRequest, SigninRequest } from '../types/user-types';

// Generate JWT token
const signToken = (id: string): string => {
  const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
  const JWT_EXPIRE = process.env.JWT_EXPIRE || '7d';

  return jwt.sign({ id }, JWT_SECRET, {
    expiresIn: JWT_EXPIRE as any,
  });
};

// User signup
export const signup = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const { username, email, password, name }: SignupRequest = req.body;

  // Check if user already exists
  const existingUser = await User.findOne({
    $or: [{ email }, { username }],
  });

  if (existingUser) {
    return next(createError('User with this email or username already exists', 400));
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 12);

  // Create user
  const user = await User.create({
    username,
    email,
    password: hashedPassword,
    name,
  });

  // Generate JWT token
  const token = signToken(user._id.toString());

  // Remove password from output
  user.password = undefined as any;

  res.status(201).json({
    status: 'success',
    token,
    data: {
      user: {
        _id: user._id.toString(),
        username: user.username,
        email: user.email,
        name: user.name,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    },
  });
});

// User signin
export const signin = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const { email, password }: SigninRequest = req.body;

  // Check if email and password exist
  if (!email || !password) {
    return next(createError('Please provide email and password', 400));
  }

  // Check if user exists and password is correct
  const user = await User.findOne({ email }).select('+password');

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return next(createError('Incorrect email or password', 401));
  }

  // Generate JWT token
  const token = signToken(user._id.toString());

  // Remove password from output
  user.password = undefined as any;

  res.status(200).json({
    status: 'success',
    token,
    data: {
      user: {
        _id: user._id.toString(),
        username: user.username,
        email: user.email,
        name: user.name,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    },
  });
});

// Get current user
export const getCurrentUser = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const userId = req.user?._id;

  if (!userId) {
    return next(createError('User ID is required', 400));
  }

  const user = await User.findById(userId);

  if (!user) {
    return next(createError('User not found', 404));
  }

  res.status(200).json({
    status: 'success',
    data: {
      user: {
        _id: user._id.toString(),
        username: user.username,
        email: user.email,
        name: user.name,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    },
  });
});

export default {
  signup,
  signin,
  getCurrentUser,
};
