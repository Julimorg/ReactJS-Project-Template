import React from 'react';
// import { useNavigate } from 'react-router-dom';
import { TicketData } from './TicketData';

const TicketTable = () => {
  // const navigate = useNavigate();

  return (
    <div className="border rounded-md p-4 bg-white">
      <div className="flex justify-between items-center mb-4">
        <p className="font-semibold">Danh sách quản lí vé đã giảm giá</p>
      </div>

      <input
        type="text"
        placeholder="Tìm kiếm loại vé..."
        className="w-full mb-4 p-2 border rounded"
      />

      <div className="overflow-x-auto">
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
            <th className="border px-4 py-2">Mã vé</th> 
              <th className="border px-4 py-2">Loại vé</th>
              <th className="border px-4 py-2">Tên vé</th>
              <th className="border px-4 py-2">Giá vé</th>
              <th className="border px-4 py-2">Mô tả</th>
              <th className="border px-4 py-2">Hình ảnh</th>
              <th className="border px-4 py-2">Combo</th>
              <th className="border px-4 py-2">Giảm giá</th>
              <th className="border px-4 py-2">Trạng thái</th>
              <th className="border px-4 py-2">Giá trị sau khi giảm</th>
            </tr>
          </thead>
          <tbody>
            {TicketData.map((TicketData) => (
              <tr key={TicketData.id} className="hover:bg-gray-50">
                <td className="border px-4 py-2">{TicketData.id}</td>
                <td className="border px-4 py-2">{TicketData.type}</td>
                <td className="border px-4 py-2">{TicketData.name}</td>
                <td className="border px-4 py-2">{TicketData.price}</td>
                <td className="border px-4 py-2">{TicketData.description}</td>
                <td className="border px-4 py-2">{TicketData.image}</td>
                <td className="border px-4 py-2">
                  <span
                    className={`px-3 py-1 text-sm rounded-full font-medium ${
                      TicketData.combo === 'Yes'
                        ? 'bg-green-20 text-green-700'
                        : 'bg-red-20 text-red-700'
                    }`}
                  >
                    {TicketData.combo === 'Yes' ? 'Có' : 'Không'}
                  </span>
                </td>
                <td className="border px-4 py-2">
                  <span
                    className={`px-3 py-1 text-sm rounded-full font-medium ${
                      TicketData.discount === 'Yes'
                        ? 'bg-green-20 text-green-700'
                        : 'bg-red-20 text-red-700'
                    }`}
                  >
                    {TicketData.discount === 'Yes' ? '10%' : '20%'}
                  </span>
                </td>
                <td className="border px-4 py-2">
                  <span
                    className={`px-3 py-1 text-sm rounded-full font-medium ${
                      TicketData.status === 'active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {TicketData.status === 'active' ? 'Hoạt động' : 'Ngừng hoạt động'}
                  </span>
                </td>
                <td className="border px-4 py-2">{TicketData.afterDiscount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TicketTable;
