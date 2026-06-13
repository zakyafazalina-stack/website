import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { connectDB } from '@/config/database.js';
import { errorHandler } from '@/middleware/errorHandler.js';
import authRoutes from '@/routes/auth.js';
import schoolRoutes from '@/routes/school.js';
import academicYearRoutes from '@/routes/academicYear.js';
import ppdbRoutes from '@/routes/ppdb.js';
import reportRoutes from '@/routes/report.js';
import { config } from '@/config/index.js';

dotenv.config();

const app = express();

// Middleware
app.use(helmet());
app.use(cors({
  origin: config.frontendUrl,
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to database
await connectDB();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/school', schoolRoutes);
app.use('/api/academic-years', academicYearRoutes);
app.use('/api/ppdb', ppdbRoutes);
app.use('/api/reports', reportRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Server is running' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route tidak ditemukan',
  });
});

// Error handler
app.use(errorHandler);

// Start server
const PORT = config.server.port;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Environment: ${config.server.nodeEnv}`);
});

export default app;
