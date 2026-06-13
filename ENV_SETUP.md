# Environment Setup Guide

## Backend Configuration

### .env File Template

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/sims

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE_IN=7d

# Email (Optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your_app_password
SMTP_FROM=noreply@smane1.sch.id

# File Upload
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# School Configuration
SCHOOL_NAME=SMA NEGERI 1
SCHOOL_PROVINCE=Your Province
SCHOOL_REGENCY=Your Regency
SCHOOL_ADDRESS=Full Address

# Frontend URL
FRONTEND_URL=http://localhost:5173

# Logging
LOG_LEVEL=info
```

### Generate JWT Secret

```bash
# Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Output: gunakan ini sebagai JWT_SECRET
```

## Frontend Configuration

### .env File Template

```env
VITE_API_URL=http://localhost:5000/api
```

## Production Environment

### Backend .env Production

```env
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/sims
JWT_SECRET=<generate-using-crypto>
JWT_EXPIRE_IN=7d
FRONTEND_URL=https://yourdomain.com
LOG_LEVEL=warn
```

### Frontend .env Production

```env
VITE_API_URL=https://api.yourdomain.com
```

## Database Seed Data

Untuk mengisi data awal sekolah, create file `backend/src/scripts/seed.ts`:

```typescript
import { User } from '../models/User';
import { SchoolProfile } from '../models/SchoolProfile';
import { connectDB } from '../config/database';

async function seed() {
  await connectDB();
  
  // Create admin user
  const admin = new User({
    name: 'Admin SIMS',
    email: 'admin@smane1.sch.id',
    password: 'Admin123456!', // Change this
    role: 'admin',
    phone: '(+62)123456789',
  });
  
  await admin.save();
  
  // Create school profile
  const profile = new SchoolProfile({
    schoolName: 'SMA NEGERI 1',
    npsn: '20123456',
    nss: '301051234567',
    province: 'Province',
    regency: 'Regency',
    address: 'Full Address',
    principalName: 'Kepala Sekolah',
    visionMission: {
      vision: 'Visi Sekolah',
      mission: ['Misi 1', 'Misi 2', 'Misi 3'],
    },
  });
  
  await profile.save();
  
  console.log('✅ Database seeded successfully');
  process.exit(0);
}

seed().catch(err => {
  console.error('❌ Seed error:', err);
  process.exit(1);
});
```

Run seed:
```bash
npx tsx src/scripts/seed.ts
```

---

**Note**: Jangan commit file `.env` ke repository. Gunakan `.env.example` sebagai template.
