import mongoose, { Schema, Document } from 'mongoose';

interface IAcademicYear extends Document {
  year: string; // 2023/2024
  startDate: Date;
  endDate: Date;
  semester1StartDate: Date;
  semester1EndDate: Date;
  semester2StartDate: Date;
  semester2EndDate: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const academicYearSchema = new Schema<IAcademicYear>(
  {
    year: {
      type: String,
      required: [true, 'Tahun akademik harus diisi'],
      unique: true,
      match: /^\d{4}\/\d{4}$/,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    semester1StartDate: {
      type: Date,
      required: true,
    },
    semester1EndDate: {
      type: Date,
      required: true,
    },
    semester2StartDate: {
      type: Date,
      required: true,
    },
    semester2EndDate: {
      type: Date,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export const AcademicYear = mongoose.model<IAcademicYear>('AcademicYear', academicYearSchema);
export type { IAcademicYear };
