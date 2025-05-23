import { Icons } from '@/Components/Icons';
import { Link, useNavigate, useLocation } from 'react-router-dom';

/**
 * Navbar component renders the application's header with branding, navigation menu, and logout functionality.
 */
const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const selectedKey = location.pathname.split('/')[1] || 'dashboard';

  const handleLogout = () => {
    navigate('/logout');
  };

  const menuItems = [
    {
      key: 'dashboard',
      label: <Link to="/dashboard">Hướng dẫn</Link>,
    },
    {
      key: 'ticket',
      label: <Link to="/ticket">Vé</Link>,
    },
    {
      key: 'find-ticket',
      label: <Link to="/find-ticket">Tìm Kiếm</Link>,
    },
    {
      key: 'shift',
      label: <Link to="/shift">Ca làm việc</Link>,
    },
    {
      key: 'report',
      label: <Link to="/report">Báo cáo</Link>,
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

      <div className="flex-1 mx-2 ">
        <Icons.Menu
          mode="horizontal"
          theme="dark"
          selectedKeys={[selectedKey]}
          className="flex justify-center gap-3 text-2xl text-white bg-transparent border-none"
          items={menuItems}
        />
      </div>

      <div className="flex items-center gap-14">
        <button
          onClick={handleLogout}
          className="flex items-center gap-1 text-white transition-transform hover:scale-110"
        >
          <Icons.User style={{ fontSize: 60 }} />
          <p className="text-xl">Nhân viên</p>
        </button>
        <button onClick={handleLogout} className="text-white transition-transform hover:scale-110">
          <Icons.Logout style={{ fontSize: 60 }} />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
