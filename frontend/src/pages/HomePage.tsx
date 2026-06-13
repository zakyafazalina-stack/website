import React from 'react';

const HomePage: React.FC = () => {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-4">
                Sistem Informasi Manajemen Sekolah
              </h1>
              <p className="text-lg text-blue-100 mb-8">
                Platform digital terpadu untuk mengelola seluruh aktivitas sekolah dengan mudah dan efisien.
              </p>
              <div className="flex space-x-4">
                <button className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-50 transition">
                  Mulai Sekarang
                </button>
                <button className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-blue-700 transition">
                  Pelajari Lebih Lanjut
                </button>
              </div>
            </div>
            <div className="bg-white bg-opacity-10 rounded-lg p-8">
              <div className="w-full h-64 bg-white bg-opacity-5 rounded-lg flex items-center justify-center">
                <span className="text-3xl text-white text-opacity-50">Dashboard Preview</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-center mb-12">Fitur Utama</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Manajemen Akademik',
              description: 'Kelola data siswa, jadwal, nilai, dan raport secara terpusat',
            },
            {
              title: 'PPDB Online',
              description: 'Sistem penerimaan peserta didik baru yang transparan dan terukur',
            },
            {
              title: 'E-Learning',
              description: 'Platform pembelajaran online untuk mendukung proses belajar mengajar',
            },
            {
              title: 'Manajemen Keuangan',
              description: 'Pantau SPP, biaya operasional, dan laporan keuangan sekolah',
            },
            {
              title: 'Perpustakaan Digital',
              description: 'Kelola koleksi buku dan akses perpustakaan secara digital',
            },
            {
              title: 'Dashboard Monitoring',
              description: 'Visualisasi data real-time untuk pengambilan keputusan yang lebih baik',
            },
          ].map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">Siap Transformasi Digital?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Bergabunglah dengan ratusan sekolah yang sudah mempercayai SIMS
          </p>
          <button className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition">
            Daftar Sekarang
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
