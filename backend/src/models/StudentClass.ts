import mongoose, { Schema, Document } from 'mongoose';

interface IStudentClass extends Document {
  name: string;
  level: number; // 10, 11, 12
  majorCode: string; // IPA, IPS, BAHASA, AGAMA
  homeroom: string;
  homeTeacher: mongoose.Types.ObjectId;
  students: mongoose.Types.ObjectId[];
  academicYear: string; // 2023/2024
  capacity: number;
  currentCount: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const studentClassSchema = new Schema<IStudentClass>(
  {
    name: {
      type: String,
      required: [true, 'Nama kelas harus diisi'],
      unique: true,
    },
    level: {
      type: Number,
      enum: [10, 11, 12],
      required: true,
    },
    majorCode: {
      type: String,
      enum: ['IPA', 'IPS', 'BAHASA', 'AGAMA'],
      required: true,
    },
    homeroom: {
      type: String,
      required: true,
    },
    homeTeacher: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    students: [
      {
        type: Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    academicYear: {
      type: String,
      required: true,
    },
    capacity: {
      type: Number,
      default: 40,
    },
    currentCount: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export const StudentClass = mongoose.model<IStudentClass>('StudentClass', studentClassSchema);
export type { IStudentClass };
