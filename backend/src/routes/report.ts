import { Router } from 'express';
import * as reportController from '@/controllers/reportController.js';
import { authMiddleware, roleMiddleware } from '@/middleware/auth.js';

const router = Router();

// Protected routes - Student can view their own reports
router.get('/student', authMiddleware, reportController.getStudentReports);
router.get('/student/:semester', authMiddleware, reportController.getStudentReport);

// Teacher routes
router.post('/', authMiddleware, roleMiddleware('guru'), reportController.createReport);
router.put('/:id', authMiddleware, roleMiddleware('guru'), reportController.updateReport);
router.get('/class/:classId', authMiddleware, roleMiddleware('guru'), reportController.getClassReports);

export default router;
