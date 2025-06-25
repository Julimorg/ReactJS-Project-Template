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
    <div className="p-4 bg-white border rounded-md">
      <div className="flex items-center justify-between mb-4">
        <p className="font-semibold">{title}</p>
        {addButtonText && onAdd && (
          <button
            className="px-4 py-2 text-white bg-blue-600 rounded hover:bg-blue-700"
            onClick={onAdd}
          >
            {addButtonText}
          </button>
        )}
      </div>

      <input
        type="text"
        placeholder="Tìm kiếm loại vé..."
        className="w-full p-2 mb-4 border rounded"
      />

      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse table-auto">
          <thead>
            <tr className="text-left bg-gray-100">
              <th className="px-4 py-2 border">Mã vé</th>
              <th className="px-4 py-2 border">Loại vé</th>
              <th className="px-4 py-2 border">Tên vé</th>
              <th className="px-4 py-2 border">Giá vé</th>
              <th className="px-4 py-2 border">Mô tả</th>
              <th className="px-4 py-2 border">Hình ảnh</th>
              <th className="px-4 py-2 border">Combo</th>
              <th className="px-4 py-2 border">Giảm giá</th>
              <th className="px-4 py-2 border">Trạng thái</th>
              {showAfterDiscount && <th className="px-4 py-2 border">Sau giảm</th>}
              {showActions && <th className="px-4 py-2 border">Thao tác</th>}
            </tr>
          </thead>
          <tbody>
            {ticketData.map((ticket) => (
              <tr key={ticket.id} className="hover:bg-gray-50">
                <td className="px-4 py-2 border">{ticket.id}</td>
                <td className="px-4 py-2 border">{ticket.type}</td>
                <td className="px-4 py-2 border">{ticket.name}</td>
                <td className="px-4 py-2 border">{ticket.price.toLocaleString()}</td>
                <td className="px-4 py-2 border">{ticket.description}</td>
                <td className="px-4 py-2 border">{ticket.image}</td>
                <td className="px-4 py-2 border">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      ticket.combo === 'Yes'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {ticket.combo === 'Yes' ? 'Có' : 'Không'}
                  </span>
                </td>
                <td className="px-4 py-2 border">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      ticket.discount === 'Yes'
                        ? 'bg-orange-100 text-orange-700'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {ticket.discount === 'Yes' ? '10%' : 'Không'}
                  </span>
                </td>
                <td className="px-4 py-2 border">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      ticket.status === 'active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {ticket.status === 'active' ? 'Hoạt động' : 'Ngừng hoạt động'}
                  </span>
                </td>
                {showAfterDiscount && (
                  <td className="px-4 py-2 font-semibold text-green-700 border">
                    {ticket.afterDiscount?.toLocaleString()}
                  </td>
                )}
                {showActions && (
                  <td className="px-4 py-2 border">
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
