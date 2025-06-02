import {
  DashboardOutlined,
  TagOutlined,
  SettingOutlined,
  UserOutlined,
  ShopOutlined,
  CalendarOutlined,
  BarChartOutlined,
  DesktopOutlined,
} from '@ant-design/icons';

import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const toggleMenu = (menu: string) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  const menuItemClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 px-4 py-2 rounded-lg text-sm ${
      isActive ? 'bg-blue-100 text-blue-700 font-medium' : 'text-gray-700 hover:bg-gray-100'
    }`;

  return (
    <aside className="w-64 h-screen p-4 bg-white shadow-md">
      <h1 className="flex items-center gap-2 mb-6 text-lg font-bold text-blue-900">
        <DesktopOutlined className="text-2xl" />
        Trang Quản Lý
      </h1>

      <div>
        <button
          onClick={() => toggleMenu('ticket')}
          className="flex items-center justify-between w-full px-4 py-2 font-medium text-gray-700 rounded-lg hover:bg-gray-100"
        >
          <span className="flex items-center gap-2">
            <TagOutlined /> {/* thay TicketOutlined thành TagOutlined */}
            Quản lý vé
          </span>
          <span>{openMenu === 'ticket' ? '▲' : '▼'}</span>
        </button>

        {openMenu === 'ticket' && (
          <div className="py-2 pl-8 space-y-2">
            <NavLink to="/tickets" className={menuItemClass}>
              <TagOutlined /> {/* cũng thay đổi ở đây */}
              Loại vé và Dịch vụ
            </NavLink>
            <NavLink to="/discounts" className={menuItemClass}>
              <TagOutlined />
              Mã giảm giá
            </NavLink>
          </div>
        )}
      </div>

      <div className="mt-4">
        <button
          onClick={() => toggleMenu('system')}
          className="flex items-center justify-between w-full px-4 py-2 font-medium text-gray-700 rounded-lg hover:bg-gray-100"
        >
          <span className="flex items-center gap-2">
            <SettingOutlined />
            Quản lý hệ thống
          </span>
          <span>{openMenu === 'system' ? '▲' : '▼'}</span>
        </button>

        {openMenu === 'system' && (
          <div className="py-2 pl-8 space-y-2">
            <NavLink to="/devices" className={menuItemClass}>
              <DesktopOutlined />
              Quản lí thiết bị
            </NavLink>
            <NavLink to="/users" className={menuItemClass}>
              <UserOutlined />
              Quản lí người dùng
            </NavLink>
            <NavLink to="/channels" className={menuItemClass}>
              <ShopOutlined />
              Quản lí kênh bán
            </NavLink>
            <NavLink to="/shifts" className={menuItemClass}>
              <CalendarOutlined />
              Quản lí ca làm việc
            </NavLink>
          </div>
        )}
      </div>

      <div className="mt-4">
        <NavLink to="/analytics" className={menuItemClass}>
          <BarChartOutlined />
          Báo cáo & Phân tích
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;
