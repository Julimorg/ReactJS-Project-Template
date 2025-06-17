import React, { useState } from 'react';
import { UserOutlined } from '@ant-design/icons';
import { Avatar } from 'antd';
import { useNavigate } from 'react-router-dom';

const Logo: React.FC = () => {
  const [showMenu, setShowMenu] = useState(false);
  const userName = 'thanhRC';
  const navigate = useNavigate();

  const handleLogout = () => {
    setShowMenu(false);
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    // Đưa toàn bộ phần này lên top và cách 1 khoảng bằng top-4
    <div className="absolute top-4 right-0 w-full flex justify-end pr-6 z-50">
      <div className="relative inline-block text-left">
        <div
          onClick={() => setShowMenu(!showMenu)}
          className="flex items-center cursor-pointer gap-2 px-4 py-2 rounded hover:bg-gray-100"
        >
          <Avatar icon={<UserOutlined />} style={{ backgroundColor: '#4CAF50' }} />
          <span className="font-semibold text-gray-700">Admin</span>
        </div>

        {showMenu && (
          <div className="absolute right-0 mt-2 w-64 bg-white border border-gray-200 rounded-xl shadow-lg z-50">
            <div className="px-6 py-4 text-sm text-gray-600 border-b">
              Tài khoản: <span className="font-semibold text-gray-900">{userName}</span>
            </div>
            <ul>
              <li>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-6 py-3 text-sm hover:bg-gray-100 rounded-b-xl text-red-600"
                >
                  Đăng xuất
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Logo;
