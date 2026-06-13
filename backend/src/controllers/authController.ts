import { Request, Response } from 'express';
import { User, IUser } from '@/models/User.js';
import { generateToken } from '@/utils/jwt.js';
import { asyncHandler, sendResponse, ApiError } from '@/middleware/errorHandler.js';
import { validateEmail, validatePassword, validatePhoneNumber, validateNISN, validateNIP } from '@/utils/validators.js';

// Register
export const register = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const { name, email, password, phone, role = 'siswa', nisn, nip } = req.body;

  // Validasi
  if (!name || !email || !password || !phone) {
    throw new ApiError(400, 'Semua field harus diisi');
  }

  if (!validateEmail(email)) {
    throw new ApiError(400, 'Email tidak valid');
  }

  const passwordValidation = validatePassword(password);
  if (!passwordValidation.valid) {
    throw new ApiError(400, passwordValidation.message || 'Password tidak valid');
  }

  if (!validatePhoneNumber(phone)) {
    throw new ApiError(400, 'Nomor telepon tidak valid');
  }

  // Cek email sudah terdaftar
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(400, 'Email sudah terdaftar');
  }

  // Buat user baru
  const user = new User({
    name,
    email,
    password,
    phone,
    role,
    nisn: role === 'siswa' ? nisn : undefined,
    nip: role === 'guru' || role === 'staff' ? nip : undefined,
  });

  await user.save();

  // Generate token
  const token = generateToken(user._id.toString(), user.role, user.email);

  sendResponse(res, 201, true, 'Registrasi berhasil', {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    token,
  });
});

// Login
export const login = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, 'Email dan password harus diisi');
  }

  // Cari user
  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw new ApiError(401, 'Email atau password salah');
  }

  // Cek password
  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    throw new ApiError(401, 'Email atau password salah');
  }

  if (!user.isActive) {
    throw new ApiError(403, 'Akun Anda telah dinonaktifkan');
  }

  // Generate token
  const token = generateToken(user._id.toString(), user.role, user.email);

  sendResponse(res, 200, true, 'Login berhasil', {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      profilePicture: user.profilePicture,
    },
    token,
  });
});

// Get current user
export const getCurrentUser = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  if (!req.user) {
    throw new ApiError(401, 'Autentikasi diperlukan');
  }

  const user = await User.findById(req.user.userId);
  if (!user) {
    throw new ApiError(404, 'User tidak ditemukan');
  }

  sendResponse(res, 200, true, 'User ditemukan', {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
      profilePicture: user.profilePicture,
    },
  });
});

// Update profile
export const updateProfile = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  if (!req.user) {
    throw new ApiError(401, 'Autentikasi diperlukan');
  }

  const { name, phone, profilePicture } = req.body;

  const user = await User.findByIdAndUpdate(
    req.user.userId,
    {
      ...(name && { name }),
      ...(phone && { phone }),
      ...(profilePicture && { profilePicture }),
    },
    { new: true, runValidators: true }
  );

  if (!user) {
    throw new ApiError(404, 'User tidak ditemukan');
  }

  sendResponse(res, 200, true, 'Profil berhasil diperbarui', {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      profilePicture: user.profilePicture,
    },
  });
});
