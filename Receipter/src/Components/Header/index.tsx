import { Icons } from '@/Components/Icons';
import { Link, useNavigate } from 'react-router-dom';

/**
 * Navbar component renders the application's header with branding, navigation menu, and logout functionality.
 *
 * - Displays the Zentry logo and title.
 * - Provides navigation links to Ticket, Cancel Ticket, Shift, and Report pages.
 * - Includes a logout button that navigates to the logout route.
 *
 * @component
 * @returns {JSX.Element} The rendered header navigation bar.
 */
const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    navigate('/logout');
  };

  return (
    <header className="flex items-center justify-between px-6 py-3 shadow-md bg-gradient-to-r from-green-900 to-green-700">
      <div className="flex items-center gap-2">
        <div className="flex items-center justify-center w-12 h-12 bg-black rounded-lg">
          <span className="text-3xl font-bold text-pink-100">Z</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-wide text-white">ZENTRY</h1>
      </div>
      <Icons.Menu
        mode="horizontal"
        theme="dark"
        defaultSelectedKeys={['ticket']}
        className="text-white bg-transparent border-none"
      >
        <Icons.Menu.Item key="ticket">
          <Link to="/ticket">Vé</Link>
        </Icons.Menu.Item>
        <Icons.Menu.Item key="cancel-ticket">
          <Link to="/cancel-ticket">Hủy vé</Link>
        </Icons.Menu.Item>
        <Icons.Menu.Item key="shift">
          <Link to="/shift">Ca làm việc</Link>
        </Icons.Menu.Item>
        <Icons.Menu.Item key="report">
          <Link to="/report">Báo Cáo</Link>
        </Icons.Menu.Item>
      </Icons.Menu>

      <button onClick={handleLogout} className="text-white transition-transform hover:scale-110">
        <Icons.User style={{ fontSize: 25 }} />
        <p>Nhân viên</p>
      </button>
      <button onClick={handleLogout} className="text-white transition-transform hover:scale-110">
        <Icons.Logout style={{ fontSize: 25 }} />
      </button>
    </header>
  );
};

export default Navbar;
