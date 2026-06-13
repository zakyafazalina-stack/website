import { Router } from 'express';
import * as ppdbController from '@/controllers/ppdbController.js';
import { authMiddleware, roleMiddleware } from '@/middleware/auth.js';

const router = Router();

// Public routes
router.post('/', ppdbController.create);
router.get('/statistics', ppdbController.getStatistics);

// Protected routes
router.get('/', authMiddleware, ppdbController.getAll);
router.get('/:id', authMiddleware, ppdbController.getById);
router.patch('/:id/status', authMiddleware, roleMiddleware('admin', 'kepala-sekolah'), ppdbController.updateStatus);

export default router;
