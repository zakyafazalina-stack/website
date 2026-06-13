import mongoose, { Schema, Document } from 'mongoose';

export interface IRegistrant extends Document {
  name: string;
  email: string;
  phone: string;
  parentName: string;
  parentPhone: string;
  address: string;
  previousSchool: string;
  joinDate: Date;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  documents: {
    birthCertificate?: string;
    reportCard?: string;
    medicalCertificate?: string;
  };
  academicYear: string;
  createdAt: Date;
  updatedAt: Date;
}

const registrantSchema = new Schema<IRegistrant>(
  {
    name: {
      type: String,
      required: [true, 'Nama calon siswa harus diisi'],
      trim: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: true,
    },
    parentName: {
      type: String,
      required: true,
    },
    parentPhone: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    previousSchool: String,
    joinDate: {
      type: Date,
      default: Date.now,
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected', 'completed'],
      default: 'pending',
    },
    documents: {
      birthCertificate: String,
      reportCard: String,
      medicalCertificate: String,
    },
    academicYear: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export const Registrant = mongoose.model<IRegistrant>('Registrant', registrantSchema);
