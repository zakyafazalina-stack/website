import { Request, Response } from 'express';
import { SchoolProfile } from '@/models/SchoolProfile.js';
import { asyncHandler, sendResponse, ApiError } from '@/middleware/errorHandler.js';

// Get school profile
export const getProfile = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const profile = await SchoolProfile.findOne();
  
  if (!profile) {
    // Return default profile jika belum ada
    const defaultProfile = {
      schoolName: 'SMA NEGERI 1',
      npsn: 'NPSN Belum Diatur',
      nss: 'NSS Belum Diatur',
      province: 'Province',
      regency: 'Regency',
      address: 'Address',
      phone: '(+62)',
      email: 'info@smane1.sch.id',
      website: 'https://smane1.sch.id',
      principalName: 'Nama Kepala Sekolah',
      principalNip: 'NIP Kepala Sekolah',
      founded: new Date().getFullYear(),
      accreditation: '-',
      visionMission: {
        vision: 'Visi belum diatur',
        mission: ['Misi belum diatur'],
      },
    };
    sendResponse(res, 200, true, 'Profil sekolah default', defaultProfile);
    return;
  }

  sendResponse(res, 200, true, 'Profil sekolah ditemukan', profile);
});

// Update school profile
export const updateProfile = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  if (!req.user || !['admin', 'kepala-sekolah'].includes(req.user.role)) {
    throw new ApiError(403, 'Akses ditolak');
  }

  let profile = await SchoolProfile.findOne();

  if (!profile) {
    profile = new SchoolProfile(req.body);
  } else {
    Object.assign(profile, req.body);
  }

  await profile.save();
  sendResponse(res, 200, true, 'Profil sekolah berhasil diperbarui', profile);
});

// Get statistics
export const getStatistics = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  // TODO: Implementasi statistik lengkap
  const stats = {
    totalStudents: 0,
    totalTeachers: 0,
    totalClasses: 0,
    totalStaff: 0,
  };

  sendResponse(res, 200, true, 'Statistik sekolah', stats);
});
