import { Icons } from '@/Components/Icons';
import { useShiftContext } from '@/Hook/LocalUseContext/CrashierShift/ShiftContext';
import { useAuthStore } from '@/Store/auth';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import ModalBox from '../ModalBox/ModalBox';
import { useState } from 'react'; // Thêm import useState

/**
 * Navbar component renders the application's header with branding, navigation menu, and logout functionality.
 */
const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const userName = useAuthStore((state) => state.userName);
  const location = useLocation();
  const { checkOffShift, resetShift, checkOnShift } = useShiftContext();
  const [isOnShift, setIsOnShift] = useState(false);
  const [isOffShift, setIsOffShift] = useState(false);
  const selectedKey = location.pathname.split('/')[1] || 'dashboard';

  const handleLogout = () => {
    if (!checkOffShift) {
      setIsOffShift(true);
    } else {
      resetShift();
      setIsOnShift(true);
      navigate('/logout');
    }
  };

  const handleTicketNavigation = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    if (checkOnShift) {
      e.preventDefault();
      setIsOnShift(true);
      console.log('hello');
    }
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
      {/* Modal Box check OnShift */}
      {isOnShift && (
        <ModalBox
          title="Vui lòng bắt đầu ca làm  "
          width="max-w-2xl"
          height="h-[10rem]"
          className="border border-gray-200 bg-gray-50"
          onOk={() => {
            console.log('OK clicked');
            setIsOnShift(false);
          }}
          onCancel={() => {
            console.log('Cancel clicked');
            setIsOnShift(false);
          }}
        >
          <div>
            <h3>Vui lòng chuyển sang trang " Ca Làm việc " để bắt đầu ca làm</h3>
          </div>
        </ModalBox>
      )}
      {/* Modal Box check OffShift */}
      {isOffShift && (
        <ModalBox
          title="Vui lòng kết thúc ra để đăng xuất  "
          width="max-w-2xl"
          height="h-[10rem]"
          className="border border-gray-200 bg-gray-50"
          onOk={() => {
            console.log('OK clicked');
            setIsOffShift(false);
          }}
          onCancel={() => {
            console.log('Cancel clicked');
            setIsOffShift(false);
          }}
        >
          <div>
            <h3>Vui lòng kết thúc ca để đăng xuất tài khoản</h3>
          </div>
        </ModalBox>
      )}
    </header>
  );
};

export default Navbar;
