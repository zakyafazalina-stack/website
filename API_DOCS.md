# 📚 SIMS API Documentation

## Base URL

```
Development: http://localhost:5000/api
Production: https://api.yourdomain.com
```

## Authentication

Semua endpoint yang dilindungi memerlukan Authorization header:

```
Authorization: Bearer <token>
```

Token didapatkan dari endpoint login.

---

## Auth Endpoints

### Register

**POST** `/auth/register`

Register user baru ke sistem.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePassword123!",
  "phone": "+62812345678",
  "role": "siswa",
  "nisn": "1234567890"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Registrasi berhasil",
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "siswa"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### Login

**POST** `/auth/login`

Login ke sistem.

**Request:**
```json
{
  "email": "john@example.com",
  "password": "SecurePassword123!"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login berhasil",
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "siswa",
      "profilePicture": "https://..."
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### Get Current User

**GET** `/auth/me`

Get informasi user yang sedang login.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "User ditemukan",
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "siswa",
      "phone": "+62812345678",
      "profilePicture": "https://..."
    }
  }
}
```

---

### Update Profile

**PUT** `/auth/profile`

Update profil user.

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "name": "John Updated",
  "phone": "+62812345679",
  "profilePicture": "https://..."
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Profil berhasil diperbarui",
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Updated",
      "email": "john@example.com",
      "phone": "+62812345679",
      "profilePicture": "https://..."
    }
  }
}
```

---

## School Endpoints

### Get School Profile

**GET** `/school/profile`

Get profil sekolah.

**Response (200):**
```json
{
  "success": true,
  "message": "Profil sekolah ditemukan",
  "data": {
    "schoolName": "SMA NEGERI 1",
    "npsn": "20123456",
    "nss": "301051234567",
    "province": "Jawa Timur",
    "regency": "Surabaya",
    "address": "Jl. Sekolah No. 1",
    "phone": "(+62)31-123456",
    "email": "info@smane1.sch.id",
    "website": "https://smane1.sch.id",
    "principalName": "Kepala Sekolah",
    "principalNip": "196512121989031001",
    "founded": 1980,
    "accreditation": "A",
    "visionMission": {
      "vision": "Visi Sekolah...",
      "mission": ["Misi 1...", "Misi 2..."]
    }
  }
}
```

---

### Update School Profile

**PUT** `/school/profile`

Update profil sekolah (Admin/Kepala Sekolah only).

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "schoolName": "SMA NEGERI 1",
  "principalName": "New Principal Name"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Profil sekolah berhasil diperbarui",
  "data": { /* updated profile */ }
}
```

---

### Get School Statistics

**GET** `/school/statistics`

Get statistik sekolah.

**Response (200):**
```json
{
  "success": true,
  "message": "Statistik sekolah",
  "data": {
    "totalStudents": 1234,
    "totalTeachers": 85,
    "totalClasses": 42,
    "totalStaff": 28
  }
}
```

---

## Academic Year Endpoints

### Get All Academic Years

**GET** `/academic-years`

Get semua tahun akademik.

**Response (200):**
```json
{
  "success": true,
  "message": "Tahun akademik ditemukan",
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "year": "2023/2024",
      "startDate": "2023-07-10",
      "endDate": "2024-06-30",
      "semester1StartDate": "2023-07-10",
      "semester1EndDate": "2023-12-15",
      "semester2StartDate": "2024-01-08",
      "semester2EndDate": "2024-06-15",
      "isActive": true
    }
  ]
}
```

---

### Create Academic Year

**POST** `/academic-years`

Create tahun akademik baru (Admin/Kepala Sekolah only).

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "year": "2024/2025",
  "startDate": "2024-07-01",
  "endDate": "2025-06-30",
  "semester1StartDate": "2024-07-01",
  "semester1EndDate": "2024-12-20",
  "semester2StartDate": "2025-01-06",
  "semester2EndDate": "2025-06-20"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Tahun akademik berhasil dibuat",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "year": "2024/2025",
    /* ... */
  }
}
```

---

## PPDB Endpoints

### Get All Registrants

**GET** `/ppdb`

Get semua pendaftar (Admin/Kepala Sekolah only).

**Query Parameters:**
- `academicYear` (optional) - Filter by tahun akademik
- `status` (optional) - Filter by status (pending, accepted, rejected, completed)

**Response (200):**
```json
{
  "success": true,
  "message": "Pendaftar ditemukan",
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Andi Wijaya",
      "email": "andi@example.com",
      "phone": "+62812345678",
      "parentName": "Budi Wijaya",
      "status": "pending",
      "academicYear": "2024/2025",
      "joinDate": "2024-06-15"
    }
  ]
}
```

---

### Create PPDB Registration

**POST** `/ppdb`

Buat registrasi PPDB baru (Public).

**Request:**
```json
{
  "name": "Andi Wijaya",
  "email": "andi@example.com",
  "phone": "+62812345678",
  "parentName": "Budi Wijaya",
  "parentPhone": "+62812345679",
  "address": "Jl. Rumah No. 1",
  "previousSchool": "SMP NEGERI 1",
  "academicYear": "2024/2025"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Pendaftaran berhasil dibuat",
  "data": { /* registrant data */ }
}
```

---

### Update Registrant Status

**PATCH** `/ppdb/:id/status`

Update status pendaftar (Admin/Kepala Sekolah only).

**Request:**
```json
{
  "status": "accepted"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Status pendaftar berhasil diperbarui",
  "data": { /* updated registrant */ }
}
```

---

## Report (E-Raport) Endpoints

### Get Student Reports

**GET** `/reports/student`

Get semua raport siswa.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Raport ditemukan",
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "academicYear": "2023/2024",
      "semester": 1,
      "grades": [
        {
          "subject": "Matematika",
          "value": 85
        }
      ],
      "attendancePercentage": 95,
      "comportmentGrade": "A"
    }
  ]
}
```

---

## Error Responses

### Validation Error

**Status:** 400

```json
{
  "success": false,
  "message": "Validation error",
  "errors": {
    "email": "Email tidak valid",
    "password": "Password minimal 6 karakter"
  }
}
```

### Unauthorized

**Status:** 401

```json
{
  "success": false,
  "message": "Token tidak ditemukan atau tidak valid"
}
```

### Forbidden

**Status:** 403

```json
{
  "success": false,
  "message": "Akses ditolak: Role tidak memiliki izin"
}
```

### Not Found

**Status:** 404

```json
{
  "success": false,
  "message": "Resource tidak ditemukan"
}
```

### Server Error

**Status:** 500

```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

---

## Rate Limiting

Sistem menggunakan rate limiting untuk mencegah abuse:

- 100 requests per 15 minutes per IP

---

## Pagination

Endpoints yang return banyak data support pagination:

**Query Parameters:**
- `page` (default: 1) - Halaman
- `limit` (default: 20, max: 100) - Jumlah item per halaman

**Response:**
```json
{
  "success": true,
  "data": [ /* items */ ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "pages": 8
  }
}
```

---

Untuk endpoint lainnya dan detailed documentation, lihat kode backend di `/src/routes/`
