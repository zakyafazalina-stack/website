import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Users,
  BookOpen,
  Wallet,
  BookMarked,
  Package,
  GraduationCap,
  Send,
  Bell,
  Settings,
  LogOut,
} from 'lucide-react';
import { useAuthStore } from '@/context/authStore';
import clsx from 'clsx';

interface SidebarProps {
  open: boolean;
}

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: FileText, label: 'Profil Sekolah', path: '/dashboard/profile' },
  { icon: Users, label: 'Manajemen Pengguna', path: '/dashboard/users' },
  { icon: GraduationCap, label: 'Akademik', path: '/dashboard/academic' },
  { icon: BookMarked, label: 'E-Raport', path: '/dashboard/raport' },
  { icon: BookOpen, label: 'E-Learning', path: '/dashboard/learning' },
  { icon: Package, label: 'Inventaris', path: '/dashboard/inventory' },
  { icon: Wallet, label: 'Keuangan', path: '/dashboard/finance' },
  { icon: BookOpen, label: 'Perpustakaan', path: '/dashboard/library' },
  { icon: FileText, label: 'PPDB', path: '/dashboard/ppdb' },
  { icon: Send, label: 'Surat Menyurat', path: '/dashboard/letters' },
  { icon: Bell, label: 'Pengumuman', path: '/dashboard/announcements' },
];

const Sidebar: React.FC<SidebarProps> = ({ open }) => {
  const location = useLocation();
  const { user, logout } = useAuthStore();

  return (
    <aside
      className={clsx(
        'bg-white border-r border-gray-200 transition-all duration-300 flex flex-col',
        open ? 'w-64' : 'w-20'
      )}
    >
      {/* Logo */}
      <div className="flex items-center justify-center h-16 border-b border-gray-200">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-lg">S</span>
        </div>
        {open && <span className="ml-2 font-bold text-lg text-gray-900">SIMS</span>}
      </div>

      {/* Menu */}
      <nav className="flex-1 overflow-y-auto px-3 py-6">
        <div className={clsx('space-y-2', !open && 'space-y-4')}>
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={clsx(
                  'flex items-center space-x-3 px-4 py-3 rounded-lg transition',
                  isActive
                    ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600'
                    : 'text-gray-600 hover:bg-gray-50'
                )}
                title={!open ? item.label : undefined}
              >
                <item.icon size={20} className="flex-shrink-0" />
                {open && <span className="text-sm font-medium">{item.label}</span>}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="border-t border-gray-200 p-3">
        <Link
          to="/dashboard/settings"
          className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-50 transition"
          title={!open ? 'Pengaturan' : undefined}
        >
          <Settings size={20} className="flex-shrink-0" />
          {open && <span className="text-sm font-medium">Pengaturan</span>}
        </Link>
        <button
          onClick={logout}
          className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition"
          title={!open ? 'Logout' : undefined}
        >
          <LogOut size={20} className="flex-shrink-0" />
          {open && <span className="text-sm font-medium">Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
