import express, { Router } from 'express';
import analyticsController from '../controllers/analyticsController';
import { authenticate } from '../middleware/auth';

const router: Router = express.Router();

// All analytics routes require authentication
router.use(authenticate);

// Analytics routes (v1)
// GET /api/v1/analytics - Get analytics data
router.get('/', analyticsController.getAnalytics);

export default router;
