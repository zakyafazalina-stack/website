import { Request, Response } from 'express';
import { AcademicYear } from '@/models/AcademicYear.js';
import { asyncHandler, sendResponse, ApiError } from '@/middleware/errorHandler.js';

// Get all academic years
export const getAll = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const academicYears = await AcademicYear.find().sort({ year: -1 });
  sendResponse(res, 200, true, 'Tahun akademik ditemukan', academicYears);
});

// Get academic year by ID
export const getById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const academicYear = await AcademicYear.findById(id);

  if (!academicYear) {
    throw new ApiError(404, 'Tahun akademik tidak ditemukan');
  }

  sendResponse(res, 200, true, 'Tahun akademik ditemukan', academicYear);
});

// Create academic year
export const create = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  if (!req.user || !['admin', 'kepala-sekolah'].includes(req.user.role)) {
    throw new ApiError(403, 'Akses ditolak');
  }

  const { year, startDate, endDate, semester1StartDate, semester1EndDate, semester2StartDate, semester2EndDate } = req.body;

  if (!year || !startDate || !endDate) {
    throw new ApiError(400, 'Semua field harus diisi');
  }

  const existingYear = await AcademicYear.findOne({ year });
  if (existingYear) {
    throw new ApiError(400, 'Tahun akademik sudah ada');
  }

  const academicYear = new AcademicYear({
    year,
    startDate,
    endDate,
    semester1StartDate,
    semester1EndDate,
    semester2StartDate,
    semester2EndDate,
  });

  await academicYear.save();
  sendResponse(res, 201, true, 'Tahun akademik berhasil dibuat', academicYear);
});

// Update academic year
export const update = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  if (!req.user || !['admin', 'kepala-sekolah'].includes(req.user.role)) {
    throw new ApiError(403, 'Akses ditolak');
  }

  const { id } = req.params;
  const academicYear = await AcademicYear.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });

  if (!academicYear) {
    throw new ApiError(404, 'Tahun akademik tidak ditemukan');
  }

  sendResponse(res, 200, true, 'Tahun akademik berhasil diperbarui', academicYear);
});

// Delete academic year
export const deleteAcademicYear = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  if (!req.user || !['admin', 'kepala-sekolah'].includes(req.user.role)) {
    throw new ApiError(403, 'Akses ditolak');
  }

  const { id } = req.params;
  const academicYear = await AcademicYear.findByIdAndDelete(id);

  if (!academicYear) {
    throw new ApiError(404, 'Tahun akademik tidak ditemukan');
  }

  sendResponse(res, 200, true, 'Tahun akademik berhasil dihapus');
});

// Set active academic year
export const setActive = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  if (!req.user || !['admin', 'kepala-sekolah'].includes(req.user.role)) {
    throw new ApiError(403, 'Akses ditolak');
  }

  const { id } = req.params;

  // Deaktifkan semua tahun akademik
  await AcademicYear.updateMany({}, { isActive: false });

  // Aktifkan tahun akademik yang dipilih
  const academicYear = await AcademicYear.findByIdAndUpdate(id, { isActive: true }, { new: true });

  if (!academicYear) {
    throw new ApiError(404, 'Tahun akademik tidak ditemukan');
  }

  sendResponse(res, 200, true, 'Tahun akademik aktif berhasil diubah', academicYear);
});
