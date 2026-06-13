import { Request, Response } from 'express';
import { Report } from '@/models/Report.js';
import { asyncHandler, sendResponse, ApiError } from '@/middleware/errorHandler.js';

// Get report by student and semester
export const getStudentReport = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  if (!req.user) {
    throw new ApiError(401, 'Autentikasi diperlukan');
  }

  const { semester, academicYear } = req.query;
  const studentId = req.user.userId;

  const report = await Report.findOne({
    student: studentId,
    semester: parseInt(semester as string),
    academicYear,
  }).populate('student class grades.teacher');

  if (!report) {
    sendResponse(res, 404, false, 'Raport tidak ditemukan');
    return;
  }

  sendResponse(res, 200, true, 'Raport ditemukan', report);
});

// Get all reports for a student
export const getStudentReports = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  if (!req.user) {
    throw new ApiError(401, 'Autentikasi diperlukan');
  }

  const studentId = req.user.userId;
  const reports = await Report.find({ student: studentId })
    .populate('class')
    .sort({ academicYear: -1, semester: -1 });

  sendResponse(res, 200, true, 'Raport ditemukan', reports);
});

// Create report (teacher only)
export const createReport = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  if (!req.user || req.user.role !== 'guru') {
    throw new ApiError(403, 'Hanya guru yang dapat membuat raport');
  }

  const { student, classId, academicYear, semester, grades, attendancePercentage, comportmentGrade } =
    req.body;

  if (!student || !classId || !academicYear || !semester) {
    throw new ApiError(400, 'Semua field wajib diisi');
  }

  const report = new Report({
    student,
    class: classId,
    academicYear,
    semester,
    grades,
    attendancePercentage,
    comportmentGrade,
  });

  await report.save();
  sendResponse(res, 201, true, 'Raport berhasil dibuat', report);
});

// Update report
export const updateReport = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  if (!req.user || req.user.role !== 'guru') {
    throw new ApiError(403, 'Hanya guru yang dapat mengubah raport');
  }

  const { id } = req.params;
  const report = await Report.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });

  if (!report) {
    throw new ApiError(404, 'Raport tidak ditemukan');
  }

  sendResponse(res, 200, true, 'Raport berhasil diperbarui', report);
});

// Get all reports in a class (teacher)
export const getClassReports = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  if (!req.user || req.user.role !== 'guru') {
    throw new ApiError(403, 'Akses ditolak');
  }

  const { classId, semester, academicYear } = req.query;
  const query: any = {};

  if (classId) query.class = classId;
  if (semester) query.semester = semester;
  if (academicYear) query.academicYear = academicYear;

  const reports = await Report.find(query)
    .populate('student')
    .sort({ createdAt: -1 });

  sendResponse(res, 200, true, 'Raport ditemukan', reports);
});
