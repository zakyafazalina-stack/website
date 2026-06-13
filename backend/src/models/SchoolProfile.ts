import mongoose, { Schema, Document } from 'mongoose';

interface ISchoolProfile extends Document {
  schoolName: string;
  npsn: string;
  nss: string;
  province: string;
  regency: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  principalName: string;
  principalNip: string;
  founded: number;
  accreditation: 'A' | 'B' | 'C' | '-';
  logo: string;
  description: string;
  visionMission: {
    vision: string;
    mission: string[];
  };
  createdAt: Date;
  updatedAt: Date;
}

const schoolProfileSchema = new Schema<ISchoolProfile>(
  {
    schoolName: {
      type: String,
      required: true,
      default: 'SMA NEGERI 1',
    },
    npsn: {
      type: String,
      required: true,
    },
    nss: {
      type: String,
      required: true,
    },
    province: {
      type: String,
      required: true,
    },
    regency: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    phone: String,
    email: String,
    website: String,
    principalName: String,
    principalNip: String,
    founded: Number,
    accreditation: {
      type: String,
      enum: ['A', 'B', 'C', '-'],
      default: '-',
    },
    logo: String,
    description: String,
    visionMission: {
      vision: String,
      mission: [String],
    },
  },
  { timestamps: true }
);

export const SchoolProfile = mongoose.model<ISchoolProfile>('SchoolProfile', schoolProfileSchema);
export type { ISchoolProfile };
