import express, { Router } from 'express';
import rateLimit from 'express-rate-limit';
import authController from '../controllers/authController';
import { authenticate } from '../middleware/auth';

const router: Router = express.Router();

// Strict rate limiting for auth endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 requests per windowMs for auth
  message: 'Too many authentication attempts, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});

// Auth routes (v1)
// POST /api/v1/auth/signup - Create a new user account
router.post('/signup', authLimiter, authController.signup);

// POST /api/v1/auth/signin - Sign in to existing account
router.post('/signin', authLimiter, authController.signin);

// GET /api/v1/auth/me - Get current user (requires authentication)
router.get('/me', authenticate, authController.getCurrentUser);

export default router;
