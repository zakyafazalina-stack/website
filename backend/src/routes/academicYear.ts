import { Router } from 'express';
import * as academicYearController from '@/controllers/academicYearController.js';
import { authMiddleware, roleMiddleware } from '@/middleware/auth.js';

const router = Router();

// Public routes
router.get('/', academicYearController.getAll);
router.get('/:id', academicYearController.getById);

// Protected routes
router.post('/', authMiddleware, roleMiddleware('admin', 'kepala-sekolah'), academicYearController.create);
router.put('/:id', authMiddleware, roleMiddleware('admin', 'kepala-sekolah'), academicYearController.update);
router.delete('/:id', authMiddleware, roleMiddleware('admin', 'kepala-sekolah'), academicYearController.deleteAcademicYear);
router.patch('/:id/set-active', authMiddleware, roleMiddleware('admin', 'kepala-sekolah'), academicYearController.setActive);

export default router;
