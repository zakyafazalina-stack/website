import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <span className="text-xl font-bold text-white">SIMS</span>
            </div>
            <p className="text-sm text-gray-400">
              Sistem Informasi Manajemen Sekolah untuk mempermudah pengelolaan aktivitas sekolah secara digital.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Kontak</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <Phone size={16} className="mt-0.5 flex-shrink-0" />
                <span>(+62) 123-456-7890</span>
              </li>
              <li className="flex items-start space-x-2">
                <Mail size={16} className="mt-0.5 flex-shrink-0" />
                <span>info@smane1.sch.id</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span>Jl. Sekolah No. 1, Kota</span>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Menu</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Beranda</a></li>
              <li><a href="#" className="hover:text-white transition">PPDB</a></li>
              <li><a href="#" className="hover:text-white transition">E-Learning</a></li>
              <li><a href="#" className="hover:text-white transition">Alumni</a></li>
            </ul>
          </div>

          {/* Jam Operasional */}
          <div>
            <h4 className="font-semibold text-white mb-4">Jam Operasional</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <Clock size={16} className="mt-0.5 flex-shrink-0" />
                <div>
                  <p>Senin - Jumat</p>
                  <p className="text-gray-400">07:00 - 16:00 WIB</p>
                </div>
              </li>
              <li className="text-gray-400">Sabtu & Minggu: Tutup</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>&copy; {currentYear} SMA NEGERI 1. Semua hak dilindungi.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition">Privacy Policy</a>
              <a href="#" className="hover:text-white transition">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
