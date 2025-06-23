import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const EditVoucher = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    discountValue: '',
    discountUnit: '',
    startDate: '',
    endDate: '',
  });

  const [errors, setErrors] = useState<{
    discountValue?: string;
    discountUnit?: string;
    startDate?: string;
    endDate?: string;
  }>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: typeof errors = {};

    if (!form.discountValue) newErrors.discountValue = 'Vui lòng nhập giá trị giảm giá';
    if (!form.discountUnit) newErrors.discountUnit = 'Vui lòng chọn đơn vị giảm';
    if (!form.startDate) newErrors.startDate = 'Vui lòng chọn ngày bắt đầu';
    if (!form.endDate) newErrors.endDate = 'Vui lòng chọn ngày kết thúc';

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log('Gửi dữ liệu:', form);
      // call API
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl mx-auto bg-white p-6 rounded-md shadow-md"
    >
      <h2 className="text-xl font-semibold text-center mb-6">
        Chỉnh sửa mã giảm giá
      </h2>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block font-medium text-gray-700">Loại vé</label>
          <input
            value="Người lớn"
            disabled
            className="w-full px-4 py-2 border border-gray-300 rounded-md bg-gray-100"
          />
        </div>

        <div>
          <label className="block font-medium text-gray-700">
            Giá trị giảm giá (%) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            name="discountValue"
            value={form.discountValue}
            onChange={handleChange}
            placeholder="Nhập giá trị giảm giá"
            className={`w-full px-4 py-2 border ${
              errors.discountValue ? 'border-red-500' : 'border-gray-300'
            } rounded-md`}
          />
          {errors.discountValue && (
            <p className="text-red-500 text-sm mt-1">{errors.discountValue}</p>
          )}
        </div>
      </div>

      <div className="mb-4">
        <label className="block font-medium text-gray-700">
          Chọn đơn vị giảm <span className="text-red-500">*</span>
        </label>
        <select
          name="discountUnit"
          value={form.discountUnit}
          onChange={handleChange}
          className={`w-full px-4 py-2 border ${
            errors.discountUnit ? 'border-red-500' : 'border-gray-300'
          } rounded-md`}
        >
          <option value="">Chọn loại vé</option>
          <option value="percent">Phần trăm</option>
          <option value="amount">Số tiền</option>
        </select>
        {errors.discountUnit && (
          <p className="text-red-500 text-sm mt-1">{errors.discountUnit}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block font-medium text-gray-700">
            Ngày bắt đầu <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            name="startDate"
            value={form.startDate}
            onChange={handleChange}
            className={`w-full px-4 py-2 border ${
              errors.startDate ? 'border-red-500' : 'border-gray-300'
            } rounded-md`}
          />
          {errors.startDate && (
            <p className="text-red-500 text-sm mt-1">{errors.startDate}</p>
          )}
        </div>

        <div>
          <label className="block font-medium text-gray-700">
            Ngày kết thúc <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            name="endDate"
            value={form.endDate}
            onChange={handleChange}
            className={`w-full px-4 py-2 border ${
              errors.endDate ? 'border-red-500' : 'border-gray-300'
            } rounded-md`}
          />
          {errors.endDate && (
            <p className="text-red-500 text-sm mt-1">{errors.endDate}</p>
          )}
        </div>
      </div>

      <div className="flex justify-end gap-4 mt-6">
        <button
          type="button"
          onClick={() => navigate('/ticketNotApplicable')}
          className="px-6 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
        >
          Hủy bỏ
        </button>
        <button
          type="submit"
          onClick={() => navigate('/ticketNotApplicable')}
          className="px-6 py-2 bg-[#1240A8] text-white rounded-md hover:bg-blue-800"
        >
          Lưu lại
        </button>
      </div>
    </form>
  );
};

export default EditVoucher;
