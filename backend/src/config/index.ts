import dotenv from 'dotenv';

dotenv.config();

export const config = {
  server: {
    port: process.env.PORT || 5000,
    nodeEnv: process.env.NODE_ENV || 'development',
  },
  database: {
    mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/sims',
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'your_super_secret_jwt_key_here_change_in_production',
    expiresIn: process.env.JWT_EXPIRE_IN || '7d',
  },
  email: {
    smtpHost: process.env.SMTP_HOST,
    smtpPort: parseInt(process.env.SMTP_PORT || '587'),
    smtpUser: process.env.SMTP_USER,
    smtpPassword: process.env.SMTP_PASSWORD,
    fromEmail: process.env.SMTP_FROM,
  },
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    apiSecret: process.env.CLOUDINARY_API_SECRET,
  },
  school: {
    name: process.env.SCHOOL_NAME || 'SMA NEGERI 1',
    province: process.env.SCHOOL_PROVINCE || 'Province Name',
    regency: process.env.SCHOOL_REGENCY || 'Regency Name',
    address: process.env.SCHOOL_ADDRESS || 'School Address',
  },
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
};
