import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddTicketForm = () => {
  const navigate = useNavigate(); 

  const [form, setForm] = useState({
    name: '',
    price: '',
    description: '',
    status: '',
    type: '',
    isCombo: false,
    image: null as File | null,
  });

  const [errors, setErrors] = useState<{
    name?: string;
    status?: string;
    type?: string;
    image?: string;
  }>({});

  const handleTextChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setForm((prev) => ({ ...prev, image: file }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: typeof errors = {};
    if (!form.name) newErrors.name = 'Vui lòng không bỏ trống thông tin';
    if (!form.status) newErrors.status = 'Vui lòng chọn trạng thái';
    if (!form.type) newErrors.type = 'Vui lòng chọn loại vé';
    if (!form.image) newErrors.image = 'Vui lòng thêm ảnh';
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      console.log('Gửi dữ liệu:', form);
      // call API here
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="full-w-3xl mx-auto bg-white p-6 rounded-md shadow-md"
    >
      <h2 className="text-2xl font-semibold text-center mb-6">Chỉnh sửa vé</h2>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="col-span-2">
          <label className="block font-medium text-gray-700">
            Tên vé <span className="text-red-500">*</span>
          </label>
          <input
            name="name"
            value={form.name}
            onChange={handleTextChange}
            placeholder="Nhập tên vé"
            className={`w-full px-4 py-2 border ${
              errors.name ? 'border-red-500 text-red-500' : 'border-gray-300'
            } rounded-md mt-1`}
          />
          {errors.name && (
            <p className="text-red-500 mt-1 text-sm">{errors.name}</p>
          )}
        </div>

        <div>
          <label className="block font-medium text-gray-700">Combo</label>
          <input
            type="checkbox"
            name="isCombo"
            checked={form.isCombo}
            onChange={handleCheckboxChange}
            className="mt-3 h-5 w-5"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block font-medium text-gray-700">
            Giá vé (VND) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleTextChange}
            placeholder="Nhập giá vé"
            className="w-full px-4 py-2 border border-gray-300 rounded-md mt-1"
          />
        </div>

        <div>
          <label className="block font-medium text-gray-700">Mô tả</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleTextChange}
            placeholder="Nhập mô tả"
            className="w-full px-4 py-2 border border-gray-300 rounded-md mt-1"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block font-medium text-gray-700">
            Trạng thái <span className="text-red-500">*</span>
          </label>
          <select
            name="status"
            value={form.status}
            onChange={handleSelectChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md mt-1"
          >
            <option value="">Chọn trạng thái</option>
            <option value="active">Hoạt động</option>
            <option value="inactive">Ngưng hoạt động</option>
          </select>
          {errors.status && (
            <p className="text-red-500 mt-1 text-sm">{errors.status}</p>
          )}
        </div>

        <div>
          <label className="block font-medium text-gray-700">
            Loại vé <span className="text-red-500">*</span>
          </label>
          <select
            name="type"
            value={form.type}
            onChange={handleSelectChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md mt-1"
          >
            <option value="">Chọn loại vé</option>
            <option value="adult">Vé người lớn</option>
            <option value="child">Vé trẻ em</option>
          </select>
          {errors.type && (
            <p className="text-red-500 mt-1 text-sm">{errors.type}</p>
          )}
        </div>
      </div>

      <div className="mb-6">
        <label className="block font-medium text-gray-700">
          Thêm ảnh <span className="text-red-500">*</span>
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md mt-1"
        />
        {errors.image && (
          <p className="text-red-500 mt-1 text-sm">{errors.image}</p>
        )}
      </div>

      <div className="flex justify-end gap-4">
        <button
          type="button"
          onClick={() => navigate('/tickets')}
          className="px-6 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
        >
          Hủy bỏ
        </button>
        <button
          type="submit"
          className="px-6 py-2 bg-[#1240A8] text-white rounded-md hover:bg-blue-800"
        >
          Lưu thay đổi
        </button>
      </div>
    </form>
  );
};

export default AddTicketForm;
