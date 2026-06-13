import mongoose, { Schema, Document } from 'mongoose';
import bcryptjs from 'bcryptjs';

interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'kepala-sekolah' | 'guru' | 'siswa' | 'orangtua' | 'staff';
  nip?: string;
  nisn?: string;
  phone: string;
  profilePicture?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(password: string): Promise<boolean>;
}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, 'Nama harus diisi'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email harus diisi'],
      unique: true,
      lowercase: true,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Email tidak valid'],
    },
    password: {
      type: String,
      required: [true, 'Password harus diisi'],
      minlength: 6,
      select: false,
    },
    role: {
      type: String,
      enum: ['admin', 'kepala-sekolah', 'guru', 'siswa', 'orangtua', 'staff'],
      default: 'siswa',
    },
    nip: {
      type: String,
      unique: true,
      sparse: true,
    },
    nisn: {
      type: String,
      unique: true,
      sparse: true,
    },
    phone: {
      type: String,
      required: true,
    },
    profilePicture: String,
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// Hash password sebelum save
userSchema.pre<IUser>('save', async function (next) {
  if (!this.isModified('password')) return next();
  
  const salt = await bcryptjs.genSalt(10);
  this.password = await bcryptjs.hash(this.password, salt);
  next();
});

// Method untuk membandingkan password
userSchema.methods.comparePassword = async function (password: string): Promise<boolean> {
  return await bcryptjs.compare(password, this.password);
};

export const User = mongoose.model<IUser>('User', userSchema);
export type { IUser };
