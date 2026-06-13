import { Router } from 'express';
import * as schoolController from '@/controllers/schoolController.js';
import { authMiddleware } from '@/middleware/auth.js';

const router = Router();

// Public routes
router.get('/profile', schoolController.getProfile);
router.get('/statistics', schoolController.getStatistics);

// Protected routes
router.put('/profile', authMiddleware, schoolController.updateProfile);

export default router;
