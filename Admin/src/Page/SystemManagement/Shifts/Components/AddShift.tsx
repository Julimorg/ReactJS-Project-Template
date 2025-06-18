import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
const AddShift = () => {
  const [form, setForm] = useState({
    shiftName: '',
    employeeName: '',
    startTime: '',
    endTime: '',
  });

  const [errors, setErrors] = useState<Partial<typeof form>>({});
  const navigate = useNavigate();
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Partial<typeof form> = {};

    if (!form.shiftName) newErrors.shiftName = 'Bắt buộc';
    if (!form.employeeName) newErrors.employeeName = 'Bắt buộc';
    if (!form.startTime) newErrors.startTime = 'Bắt buộc';
    if (!form.endTime) newErrors.endTime = 'Bắt buộc';

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log('Gửi dữ liệu:', form);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-[500px] p-6 rounded-xl shadow-md"
      >
        <h2 className="text-center text-lg font-semibold mb-6">
          Thêm ca làm việc mới
        </h2>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium mb-1 block">
              Tên ca làm việc <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="shiftName"
              value={form.shiftName}
              onChange={handleChange}
              placeholder="Nhập tên ca làm việc"
              className={`w-full px-3 py-2 border rounded-md ${
                errors.shiftName ? 'border-red-500' : 'border-gray-300'
              }`}
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-1 block">
              Tên nhân sự <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="employeeName"
              value={form.employeeName}
              onChange={handleChange}
              placeholder="Nhập tên người dùng"
              className={`w-full px-3 py-2 border rounded-md ${
                errors.employeeName ? 'border-red-500' : 'border-gray-300'
              }`}
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-1 block">
              Giờ bắt đầu <span className="text-red-500">*</span>
            </label>
            <input
              type="time"
              name="startTime"
              value={form.startTime}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md ${
                errors.startTime ? 'border-red-500' : 'border-gray-300'
              }`}
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-1 block">
              Giờ kết thúc <span className="text-red-500">*</span>
            </label>
            <input
              type="time"
              name="endTime"
              value={form.endTime}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md ${
                errors.endTime ? 'border-red-500' : 'border-gray-300'
              }`}
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
        <button
          type="button"
          onClick={() => navigate('/shifts')}
          className="px-5 py-2 border rounded-md text-gray-800 bg-gray-100 hover:bg-gray-200"
        >
          Hủy bỏ
        </button>
          <button
            type="submit"
            className="px-6 py-2 bg-blue-700 text-white rounded-md hover:bg-blue-800"
          >
            Lưu lại
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddShift;
