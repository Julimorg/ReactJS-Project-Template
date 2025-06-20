import React from 'react';

const FilterForm = () => {
  return (
    <div className="bg-white p-4 rounded shadow space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Ngày bắt đầu</label>
          <input type="date" className="w-full border rounded p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Ngày kết thúc</label>
          <input type="date" className="w-full border rounded p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Chọn loại vé</label>
          <select className="w-full border rounded p-2">
            <option>Chọn loại vé</option>
            <option>Vé vào cổng</option>
            <option>Vé dịch vụ</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Chọn kênh bán</label>
          <select className="w-full border rounded p-2">
            <option>Chọn kênh bán</option>
            <option>Máy POS</option>
            <option>Online</option>
          </select>
        </div>
      </div>
      <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        Tạo báo cáo
      </button>
    </div>
  );
};

export default FilterForm;