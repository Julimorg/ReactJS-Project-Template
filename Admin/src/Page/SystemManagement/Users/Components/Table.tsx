

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Data } from './Data';
import {  FaTrash } from 'react-icons/fa';
import { SettingFilled } from '@ant-design/icons';

const Table = () => {
  const navigate = useNavigate();

  return (
    <div className="border rounded-md p-4 bg-white">
            <div className="flex justify-between items-center mb-4">
        <p className="font-semibold">Quản lí người dùng</p>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          onClick={() => navigate('/add-users')}
        >
          + Thêm người dùng
        </button>
      </div>

      <input
        type="text"
        placeholder="Tìm kiếm..."
        className="w-full mb-4 p-2 border rounded"
      />

      <div className="overflow-x-auto">
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="border px-4 py-2">Số thứ tự</th>
            <th className="border px-4 py-2">Tên</th> 
              <th className="border px-4 py-2">Email</th>
              <th className="border px-4 py-2">Vai trò</th>
              <th className="border px-4 py-2">Trạng thái</th>
              <th className="border px-4 py-2">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {Data.map((Data) => (
              <tr key={Data.id} className="hover:bg-gray-50">
                <td className="border px-4 py-2">{Data.id}</td>
                <td className="border px-4 py-2">{Data.name}</td>
                <td className="border px-4 py-2">{Data.email}</td>
                <td className="border px-4 py-2">{Data.role}</td>
                <td className="border px-4 py-2">
                  <span
                    className={`px-3 py-1 text-sm rounded-full font-medium ${
                      Data.status === 'active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {Data.status === 'active' ? 'Hoạt động' : 'Ngừng hoạt động'}
                  </span>
                </td>
                <td className="border px-4 py-2">
                  <div className="flex gap-3 text-lg text-gray-600">
                    <button
                      className="hover:text-blue-600"
                      onClick={() => navigate('/settings-users')}
                    >
                      <SettingFilled />
                    </button>
                    <button
                      className="hover:text-red-600"
                      onClick={() => navigate('/delete-users',)}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
