# Sistem Informasi Manajemen Sekolah (SIMS) SMA NEGERI 1

Sistem informasi terpadu untuk mengelola seluruh aktivitas sekolah secara digital, modern, dan profesional.

## 🌟 Fitur Utama

- **Website Profil Sekolah** - Informasi lengkap sekolah, visi misi, fasilitas
- **PPDB Online** - Sistem penerimaan peserta didik baru yang transparan
- **Akademik** - Manajemen kelas, siswa, jadwal, dan kurikulum
- **E-Raport** - Laporan nilai siswa secara digital
- **E-Learning** - Platform pembelajaran online berbasis web
- **Keuangan** - Manajemen SPP, biaya operasional, dan laporan keuangan
- **Kepegawaian** - Data dan manajemen tenaga pendidik dan kependidikan
- **Perpustakaan** - Manajemen koleksi buku dan peminjaman
- **Inventaris** - Tracking aset dan perlengkapan sekolah
- **Alumni** - Database dan komunikasi alumni
- **Absensi Digital** - Sistem presensi siswa dan guru
- **Surat Menyurat** - Manajemen surat masuk dan keluar
- **Pengumuman** - Publikasi berita dan pengumuman sekolah
- **Dashboard Monitoring** - Visualisasi data real-time

## 🏗️ Struktur Project

```
website/
├── backend/              # Node.js + Express API
│   ├── src/
│   │   ├── config/       # Konfigurasi database, JWT, dll
│   │   ├── models/       # Mongoose schemas
│   │   ├── controllers/  # Business logic
│   │   ├── routes/       # API routes
│   │   ├── middleware/   # Auth, error handling, dll
│   │   ├── services/     # Business logic services
│   │   ├── utils/        # Utility functions
│   │   └── index.ts      # Entry point
│   ├── package.json
│   ├── tsconfig.json
│   ├── Dockerfile
│   └── .env.example
├── frontend/             # React + TypeScript + Vite
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── services/     # API service
│   │   ├── context/      # Zustand stores
│   │   ├── hooks/        # Custom React hooks
│   │   ├── styles/       # Global styles
│   │   ├── utils/        # Utility functions
│   │   ├── App.tsx       # Main app component
│   │   └── main.tsx      # Entry point
│   ├── index.html
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   ├── package.json
│   ├── Dockerfile
│   └── .env.example
├── docker-compose.yml
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ atau 20+
- MongoDB 5.0+
- npm atau yarn

### Development Setup

1. **Clone dan Setup Backend**

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Backend akan berjalan di `http://localhost:5000`

2. **Setup Frontend** (di terminal baru)

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend akan berjalan di `http://localhost:5173`

### Menggunakan Docker

```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f
```

## 📝 API Documentation

### Authentication Endpoints

- `POST /api/auth/register` - Registrasi user baru
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### School Endpoints

- `GET /api/school/profile` - Get profil sekolah
- `PUT /api/school/profile` - Update profil sekolah (admin only)
- `GET /api/school/statistics` - Get statistik sekolah

### Academic Year Endpoints

- `GET /api/academic-years` - Get semua tahun akademik
- `POST /api/academic-years` - Create tahun akademik (admin only)
- `PUT /api/academic-years/:id` - Update tahun akademik (admin only)
- `DELETE /api/academic-years/:id` - Delete tahun akademik (admin only)
- `PATCH /api/academic-years/:id/set-active` - Set tahun akademik aktif (admin only)

## 🔐 User Roles

- **Admin** - Akses penuh ke semua fitur
- **Kepala Sekolah** - Monitoring dan pelaporan
- **Guru** - Manajemen kelas dan nilai
- **Siswa** - Akses akademik dan e-learning
- **Orang Tua** - Monitoring perkembangan anak
- **Staff** - Manajemen operasional

## 🛠️ Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB + Mongoose
- **Language**: TypeScript
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcryptjs
- **Validation**: express-validator
- **File Upload**: Multer + Cloudinary

### Frontend
- **Library**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Routing**: React Router
- **UI Icons**: Lucide React
- **Notifications**: React Hot Toast

## 📦 Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/sims
JWT_SECRET=your_secret_key
JWT_EXPIRE_IN=7d
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## 📚 Development Guidelines

### Code Standards
- Menggunakan TypeScript strict mode
- ESLint untuk code linting
- Prettier untuk code formatting
- Clean Code principles

### Folder Structure
- Organized by feature/module
- Separation of concerns
- Reusable components

### Git Workflow
- Feature branches dari `main`
- Meaningful commit messages
- Pull requests dengan deskripsi

## 🧪 Testing

```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test
```

## 📖 Documentation

- [Backend API Docs](./backend/README.md)
- [Frontend Guide](./frontend/README.md)
- [Deployment Guide](./DEPLOYMENT.md)

## 🚢 Deployment

### Production Setup

1. **Environment Variables**
   - Set production environment variables
   - Secure JWT secret
   - Configure MongoDB production URI

2. **Docker Build**
```bash
docker build -t sims:latest ./backend
docker build -t sims-frontend:latest ./frontend
```

3. **VPS/Server Deployment**
   - Use PM2 atau systemd untuk process management
   - Setup reverse proxy dengan Nginx
   - Configure SSL certificates dengan Let's Encrypt
   - Setup backup dan monitoring

## 🤝 Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

MIT License - Lihat [LICENSE](LICENSE) untuk detail

## 📞 Support

Untuk pertanyaan atau support:
- Email: support@smane1.sch.id
- Phone: (+62) 123-456-7890

## 🎯 Roadmap

- [ ] Mobile app (React Native)
- [ ] Advanced reporting & analytics
- [ ] Integration dengan sistem pemerintah
- [ ] SMS & Email notifications
- [ ] Video conferencing untuk e-learning
- [ ] AI-powered recommendations
- [ ] Multi-bahasa support

---

Dikembangkan dengan ❤️ untuk SMA NEGERI 1