import mongoose, { Schema, Document } from 'mongoose';

interface IGrade extends Document {
  subject: string;
  value: number;
  semester: 1 | 2;
  academicYear: string;
  teacher: mongoose.Types.ObjectId;
  notes?: string;
}

interface IReport extends Document {
  student: mongoose.Types.ObjectId;
  class: mongoose.Types.ObjectId;
  academicYear: string;
  semester: 1 | 2;
  grades: IGrade[];
  attendancePercentage: number;
  comportmentGrade: string;
  teacherNotes?: string;
  parentSignature?: string;
  issuedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const gradeSchema = new Schema<IGrade>({
  subject: {
    type: String,
    required: true,
  },
  value: {
    type: Number,
    required: true,
    min: 0,
    max: 100,
  },
  semester: {
    type: Number,
    enum: [1, 2],
    required: true,
  },
  academicYear: String,
  teacher: {
    type: Schema.Types.ObjectId,
    ref: 'User',
  },
  notes: String,
});

const reportSchema = new Schema<IReport>(
  {
    student: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    class: {
      type: Schema.Types.ObjectId,
      ref: 'StudentClass',
      required: true,
    },
    academicYear: {
      type: String,
      required: true,
    },
    semester: {
      type: Number,
      enum: [1, 2],
      required: true,
    },
    grades: [gradeSchema],
    attendancePercentage: {
      type: Number,
      default: 100,
      min: 0,
      max: 100,
    },
    comportmentGrade: {
      type: String,
      enum: ['A', 'B', 'C'],
      default: 'A',
    },
    teacherNotes: String,
    parentSignature: String,
    issuedAt: Date,
  },
  { timestamps: true }
);

export const Report = mongoose.model<IReport>('Report', reportSchema);
export type { IReport, IGrade };
