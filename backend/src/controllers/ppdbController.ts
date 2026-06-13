import { Request, Response } from 'express';
import { Registrant } from '@/models/Registrant.js';
import { asyncHandler, sendResponse, ApiError } from '@/middleware/errorHandler.js';

// Get all registrants
export const getAll = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  if (!req.user || !['admin', 'kepala-sekolah'].includes(req.user.role)) {
    throw new ApiError(403, 'Akses ditolak');
  }

  const { academicYear, status } = req.query;
  const query: any = {};

  if (academicYear) query.academicYear = academicYear;
  if (status) query.status = status;

  const registrants = await Registrant.find(query).sort({ createdAt: -1 });
  sendResponse(res, 200, true, 'Pendaftar ditemukan', registrants);
});

// Get registrant by ID
export const getById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const registrant = await Registrant.findById(id);

  if (!registrant) {
    throw new ApiError(404, 'Pendaftar tidak ditemukan');
  }

  sendResponse(res, 200, true, 'Pendaftar ditemukan', registrant);
});

// Create registration
export const create = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const { name, email, phone, parentName, parentPhone, address, previousSchool, academicYear } =
    req.body;

  if (!name || !email || !phone || !parentName || !parentPhone || !academicYear) {
    throw new ApiError(400, 'Semua field wajib diisi');
  }

  const registrant = new Registrant({
    name,
    email,
    phone,
    parentName,
    parentPhone,
    address,
    previousSchool,
    academicYear,
  });

  await registrant.save();
  sendResponse(res, 201, true, 'Pendaftaran berhasil dibuat', registrant);
});

// Update registration status
export const updateStatus = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  if (!req.user || !['admin', 'kepala-sekolah'].includes(req.user.role)) {
    throw new ApiError(403, 'Akses ditolak');
  }

  const { id } = req.params;
  const { status } = req.body;

  if (!['pending', 'accepted', 'rejected', 'completed'].includes(status)) {
    throw new ApiError(400, 'Status tidak valid');
  }

  const registrant = await Registrant.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  );

  if (!registrant) {
    throw new ApiError(404, 'Pendaftar tidak ditemukan');
  }

  sendResponse(res, 200, true, 'Status pendaftar berhasil diperbarui', registrant);
});

// Get statistics
export const getStatistics = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const { academicYear } = req.query;
  const query: any = {};

  if (academicYear) query.academicYear = academicYear;

  const total = await Registrant.countDocuments(query);
  const accepted = await Registrant.countDocuments({ ...query, status: 'accepted' });
  const rejected = await Registrant.countDocuments({ ...query, status: 'rejected' });
  const pending = await Registrant.countDocuments({ ...query, status: 'pending' });

  sendResponse(res, 200, true, 'Statistik PPDB', {
    total,
    accepted,
    rejected,
    pending,
  });
});
