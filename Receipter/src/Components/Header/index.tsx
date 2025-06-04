import { Icons } from '@/Components/Icons';

import { useAuthStore } from '@/Store/auth';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';

/**
 * Navbar component renders the application's header with branding, navigation menu, and logout functionality.
 */
const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const userName = useAuthStore((state) => state.userName);
  const location = useLocation();

  const selectedKey = location.pathname.split('/')[1] || 'dashboard';

  const handleLogout = () => {
    // Chỉ logout bình thường, không check shift nữa
    navigate('/logout');
  };

  // Điều hướng bình thường cho menu Ticket (bỏ kiểm tra shift)
  const handleTicketNavigation = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    // Không chặn hoặc mở modal nữa
  };

  const menuItems = [
    {
      key: 'dashboard',
      label: (
        <Link
          to="/dashboard"
          className={`px-4 py-2 rounded-md text-white text-lg transition-colors duration-300 ${
            selectedKey === 'dashboard' ? 'bg-white/25 font-semibold' : 'hover:bg-white/10'
          }`}
        >
          Hướng dẫn
        </Link>
      ),
    },
    {
      key: 'ticket',
      label: (
        <Link
          to="/ticket"
          onClick={handleTicketNavigation}
          className={`px-4 py-2 rounded-md text-white text-lg transition-colors duration-300 ${
            selectedKey === 'ticket' ? 'bg-white/25 font-semibold' : 'hover:bg-white/10'
          }`}
        >
          Vé
        </Link>
      ),
    },
    {
      key: 'find-ticket',
      label: (
        <Link
          to="/find-ticket"
          className={`px-4 py-2 rounded-md text-white text-lg transition-colors duration-300 ${
            selectedKey === 'find-ticket' ? 'bg-white/25 font-semibold' : 'hover:bg-white/10'
          }`}
        >
          Tìm Kiếm
        </Link>
      ),
    },
    {
      key: 'shift',
      label: (
        <Link
          to="/shift"
          className={`px-4 py-2 rounded-md text-white text-lg transition-colors duration-300 ${
            selectedKey === 'shift' ? 'bg-white/25 font-semibold' : 'hover:bg-white/10'
          }`}
        >
          Ca làm việc
        </Link>
      ),
    },
    {
      key: 'report',
      label: (
        <Link
          to="/report"
          className={`px-4 py-2 rounded-md text-white text-lg transition-colors duration-300 ${
            selectedKey === 'report' ? 'bg-white/25 font-semibold' : 'hover:bg-white/10'
          }`}
        >
          Báo cáo
        </Link>
      ),
    },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 flex items-center justify-between px-6 py-6 shadow-md bg-gradient-to-r from-green-900 to-green-700 z-[1000]">
      <div className="flex items-center gap-2 ml-3">
        <div className="flex items-center justify-center w-12 h-12 bg-black rounded-lg">
          <span className="text-4xl font-bold text-pink-100">Z</span>
        </div>
        <h1 className="text-4xl font-extrabold tracking-wide text-white">ZENTRY</h1>
      </div>

      <div className="flex-1 mx-2">
        <nav className="flex justify-center gap-4 text-xl text-white">
          {menuItems.map(({ key, label }) => (
            <div key={key}>{label}</div>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-14">
        <button
          onClick={() => alert('Chức năng này chưa được triển khai.')}
          className="flex items-center gap-1 text-white transition-transform hover:scale-110"
        >
          <Icons.User style={{ fontSize: 60 }} />
          <p className="text-xl">{userName}</p>
        </button>
        <button onClick={handleLogout} className="text-white transition-transform hover:scale-110">
          <Icons.Logout style={{ fontSize: 60 }} />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
