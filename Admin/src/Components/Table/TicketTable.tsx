import React from 'react';
import { FaEdit, FaTrash, FaPlusCircle } from 'react-icons/fa'; // dùng FaPlusCircle cho nút thêm

interface Ticket {
  id: string;
  type: string;
  name: string;
  price: number;
  description: string;
  image: string;
  combo: string;
  discount: string;
  status: string;
  afterDiscount?: number;
}

interface TicketTableProps {
  title: string;
  ticketData: Ticket[];
  showAfterDiscount?: boolean;
  showActions?: boolean;
  addButtonText?: string;
  onAdd?: () => void;
  onAddRow?: (ticket: Ticket) => void;
  onEdit?: (ticket: Ticket) => void;
  onDelete?: (ticket: Ticket) => void;
}

const TicketTable: React.FC<TicketTableProps> = ({
  title,
  ticketData,
  showAfterDiscount = false,
  showActions = false,
  addButtonText,
  onAdd,
  onAddRow,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="border rounded-md p-4 bg-white">
      <div className="flex justify-between items-center mb-4">
        <p className="font-semibold">{title}</p>
        {addButtonText && onAdd && (
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            onClick={onAdd}
          >
            {addButtonText}
          </button>
        )}
      </div>

      <input
        type="text"
        placeholder="Tìm kiếm loại vé..."
        className="w-full mb-4 p-2 border rounded"
      />

      <div className="overflow-x-auto">
        <table className="w-full table-auto border-collapse text-sm">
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
              {showAfterDiscount && <th className="border px-4 py-2">Sau giảm</th>}
              {showActions && <th className="border px-4 py-2">Thao tác</th>}
            </tr>
          </thead>
          <tbody>
            {ticketData.map((ticket) => (
              <tr key={ticket.id} className="hover:bg-gray-50">
                <td className="border px-4 py-2">{ticket.id}</td>
                <td className="border px-4 py-2">{ticket.type}</td>
                <td className="border px-4 py-2">{ticket.name}</td>
                <td className="border px-4 py-2">{ticket.price.toLocaleString()}</td>
                <td className="border px-4 py-2">{ticket.description}</td>
                <td className="border px-4 py-2">{ticket.image}</td>
                <td className="border px-4 py-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${ticket.combo === 'Yes' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {ticket.combo === 'Yes' ? 'Có' : 'Không'}
                  </span>
                </td>
                <td className="border px-4 py-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${ticket.discount === 'Yes' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-600'}`}>
                    {ticket.discount === 'Yes' ? '10%' : 'Không'}
                  </span>
                </td>
                <td className="border px-4 py-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${ticket.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {ticket.status === 'active' ? 'Hoạt động' : 'Ngừng hoạt động'}
                  </span>
                </td>
                {showAfterDiscount && (
                  <td className="border px-4 py-2 font-semibold text-green-700">
                    {ticket.afterDiscount?.toLocaleString()}
                  </td>
                )}
                {showActions && (
                  <td className="border px-4 py-2">
                    <div className="flex gap-3 text-lg text-gray-600">
                      {onAddRow && (
                        <button onClick={() => onAddRow(ticket)} className="hover:text-green-600">
                          <FaPlusCircle />
                        </button>
                      )}
                      {onEdit && (
                        <button onClick={() => onEdit(ticket)} className="hover:text-blue-600">
                          <FaEdit />
                        </button>
                      )}
                      {onDelete && (
                        <button onClick={() => onDelete(ticket)} className="hover:text-red-600">
                          <FaTrash />
                        </button>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TicketTable;
