import React from 'react';
import { Menu, LogOut, Settings, User } from 'lucide-react';
import { useAuthStore } from '@/context/authStore';

interface TopBarProps {
  onSidebarToggle: () => void;
}

const TopBar: React.FC<TopBarProps> = ({ onSidebarToggle }) => {
  const { user, logout } = useAuthStore();
  const [profileOpen, setProfileOpen] = React.useState(false);

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
      <button
        onClick={onSidebarToggle}
        className="p-2 hover:bg-gray-100 rounded-lg transition"
      >
        <Menu size={24} className="text-gray-600" />
      </button>

      <div className="flex items-center space-x-4 relative">
        <button
          onClick={() => setProfileOpen(!profileOpen)}
          className="flex items-center space-x-3 p-2 hover:bg-gray-100 rounded-lg transition"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <span className="text-gray-700 font-medium">{user?.name}</span>
        </button>

        {profileOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
            <div className="p-4 border-b border-gray-200">
              <p className="text-sm font-medium text-gray-900">{user?.name}</p>
              <p className="text-xs text-gray-500">{user?.email}</p>
            </div>
            <a
              href="/dashboard/profile"
              className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-50 transition text-gray-700"
            >
              <User size={18} />
              <span>Profil</span>
            </a>
            <a
              href="/dashboard/settings"
              className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-50 transition text-gray-700"
            >
              <Settings size={18} />
              <span>Pengaturan</span>
            </a>
            <button
              onClick={() => {
                logout();
                setProfileOpen(false);
              }}
              className="w-full flex items-center space-x-2 px-4 py-2 hover:bg-gray-50 transition text-red-600 border-t border-gray-200"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TopBar;
