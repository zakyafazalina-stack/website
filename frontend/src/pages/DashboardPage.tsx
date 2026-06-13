import React from 'react';

const DashboardPage: React.FC = () => {
  const stats = [
    { label: 'Total Siswa', value: '1,234', change: '+5.2%' },
    { label: 'Total Guru', value: '85', change: '+2.1%' },
    { label: 'Total Kelas', value: '42', change: '0%' },
    { label: 'Total Staff', value: '28', change: '+1.2%' },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Selamat datang di Sistem Informasi Manajemen Sekolah</p>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
              </div>
              <div className={`text-sm font-semibold ${stat.change.startsWith('+') ? 'text-green-600' : 'text-gray-600'}`}>
                {stat.change}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Content Areas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Aktivitas Terbaru</h2>
          <div className="space-y-4">
            <div className="border-l-4 border-blue-600 pl-4">
              <p className="font-medium text-gray-900">Sistem PPDB dibuka</p>
              <p className="text-sm text-gray-600">2 jam yang lalu</p>
            </div>
            <div className="border-l-4 border-green-600 pl-4">
              <p className="font-medium text-gray-900">Data akademik diperbarui</p>
              <p className="text-sm text-gray-600">5 jam yang lalu</p>
            </div>
            <div className="border-l-4 border-purple-600 pl-4">
              <p className="font-medium text-gray-900">Laporan keuangan terbit</p>
              <p className="text-sm text-gray-600">1 hari yang lalu</p>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Akses Cepat</h2>
          <div className="grid grid-cols-2 gap-4">
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-left">
              <p className="font-medium text-gray-900">PPDB Online</p>
              <p className="text-xs text-gray-600">Kelola pendaftaran</p>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-left">
              <p className="font-medium text-gray-900">E-Raport</p>
              <p className="text-xs text-gray-600">Lihat nilai siswa</p>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-left">
              <p className="font-medium text-gray-900">Keuangan</p>
              <p className="text-xs text-gray-600">Kelola SPP</p>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-left">
              <p className="font-medium text-gray-900">E-Learning</p>
              <p className="text-xs text-gray-600">Buka ruang kelas</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
