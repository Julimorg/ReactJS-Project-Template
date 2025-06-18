import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface DeleteTicketProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const DeleteTicket: React.FC<DeleteTicketProps> = ({
  isOpen,
  onClose,
  onConfirm,
}) => {
  const [isChecked, setIsChecked] = useState(false);
  const navigate = useNavigate();

  // Reset checkbox mỗi khi modal mở lại
  useEffect(() => {
    if (isOpen) {
      setIsChecked(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-lg shadow-lg w-[400px] p-6">
        <h2 className="text-lg font-semibold text-center mb-4">Xác nhận xóa vé</h2>
        <p className="text-sm text-gray-700 mb-1">Bạn có chắc chắn muốn xóa vé này không?</p>
        <p className="text-sm text-gray-500 mb-4">Hành động này không thể hoàn tác.</p>

        <label className="flex items-center gap-3 mb-6 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={isChecked}
            onChange={(e) => setIsChecked(e.target.checked)}
            className="w-5 h-5"
          />
          <span className="text-gray-800 text-sm">Tôi đồng ý xóa</span>
        </label>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              navigate('/tickets');
            }}
            className="px-6 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
          >
            Hủy bỏ
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            disabled={!isChecked}
            className={`px-6 py-2 rounded-md text-white font-semibold ${
              isChecked ? 'bg-red-600 hover:bg-red-700' : 'bg-red-300 cursor-not-allowed'
            }`}
          >
            Xóa
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteTicket;
