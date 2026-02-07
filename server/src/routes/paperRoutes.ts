import express, { Router } from 'express';
import paperController from '../controllers/paperController';
import { authenticate } from '../middleware/auth';

const router: Router = express.Router();

// All paper routes require authentication
router.use(authenticate);

// Paper routes (v1)
// POST /api/v1/papers - Create a new paper
router.post('/', paperController.createPaper);

// GET /api/v1/papers - Get all papers (with filters)
router.get('/', paperController.getPapers);

// GET /api/v1/papers/:id - Get a single paper by ID
router.get('/:id', paperController.getPaperById);

// PUT /api/v1/papers/:id - Update a paper by ID
router.put('/:id', paperController.updatePaper);

// DELETE /api/v1/papers/:id - Delete a paper by ID
router.delete('/:id', paperController.deletePaper);

export default router;
