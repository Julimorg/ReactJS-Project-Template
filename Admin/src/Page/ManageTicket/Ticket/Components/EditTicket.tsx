import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const EditService: React.FC = () => {
  const navigate = useNavigate();

  const [formVi, setFormVi] = useState({
    name: '',
    type: '',
    price: '',
    description: '',
    image: null as File | null,
  });

  const [formEn, setFormEn] = useState({
    name: '',
    type: '',
    description: '',
  });

  const [errors, setErrors] = useState<{
    vi?: string;
    en?: string;
    image?: string;
  }>({});

  const handleChangeVi = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormVi((prev) => ({ ...prev, [name]: value }));
  };

  const handleChangeEn = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormEn((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormVi((prev) => ({ ...prev, image: file }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: typeof errors = {};
    if (!formVi.name || !formVi.type || !formVi.description || !formVi.price) {
      newErrors.vi = 'Vui lòng nhập đầy đủ thông tin tiếng Việt';
    }
    if (!formEn.name || !formEn.type || !formEn.description) {
      newErrors.en = 'Vui lòng nhập đầy đủ thông tin tiếng Anh';
    }
    if (!formVi.image) {
      newErrors.image = 'Vui lòng chọn hình ảnh';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    // TODO: API call for formVi (language_id: 'vi') & formEn (language_id: 'en')
    console.log('Dữ liệu VI:', formVi);
    console.log('Dữ liệu EN:', formEn);

    alert('Gửi thành công (giả lập)');
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl p-6 mx-auto bg-white rounded shadow">
      <h2 className="mb-6 text-2xl font-semibold text-center">Chỉnh Sửa Dịch Vụ</h2>

      <div className="grid grid-cols-2 gap-8">
        {/* Tiếng Việt */}
        <div>
          <h3 className="mb-2 text-lg font-semibold">Tiếng Việt</h3>
          <div className="mb-4">
            <label className="block font-medium">Tên dịch vụ *</label>
            <input
              name="name"
              value={formVi.name}
              onChange={handleChangeVi}
              className="w-full px-4 py-2 mt-1 border border-gray-300 rounded"
              placeholder="Nhập tên dịch vụ"
            />
          </div>
          <div className="mb-4">
            <label className="block font-medium">Loại dịch vụ *</label>
            <input
              name="type"
              value={formVi.type}
              onChange={handleChangeVi}
              className="w-full px-4 py-2 mt-1 border border-gray-300 rounded"
              placeholder="Nhập loại dịch vụ"
            />
          </div>
          <div className="mb-4">
            <label className="block font-medium">Giá (VND) *</label>
            <input
              name="price"
              type="number"
              value={formVi.price}
              onChange={handleChangeVi}
              className="w-full px-4 py-2 mt-1 border border-gray-300 rounded"
              placeholder="Nhập giá"
            />
          </div>
          <div className="mb-4">
            <label className="block font-medium">Mô tả *</label>
            <textarea
              name="description"
              value={formVi.description}
              onChange={handleChangeVi}
              className="w-full px-4 py-2 mt-1 border border-gray-300 rounded"
              placeholder="Nhập mô tả"
            />
          </div>
          <div className="mb-4">
            <label className="block font-medium">Ảnh *</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full mt-1"
            />
          </div>
          {errors.vi && <p className="text-red-500">{errors.vi}</p>}
          {errors.image && <p className="text-red-500">{errors.image}</p>}
        </div>

        {/* English */}
        <div>
          <h3 className="mb-2 text-lg font-semibold">Tiếng Anh</h3>
          <div className="mb-4">
            <label className="block font-medium">Service Name *</label>
            <input
              name="name"
              value={formEn.name}
              onChange={handleChangeEn}
              className="w-full px-4 py-2 mt-1 border border-gray-300 rounded"
              placeholder="Enter service name"
            />
          </div>
          <div className="mb-4">
            <label className="block font-medium">Service Type *</label>
            <input
              name="type"
              value={formEn.type}
              onChange={handleChangeEn}
              className="w-full px-4 py-2 mt-1 border border-gray-300 rounded"
              placeholder="Enter service type"
            />
          </div>
          <div className="mb-4">
            <label className="block font-medium">Description *</label>
            <textarea
              name="description"
              value={formEn.description}
              onChange={handleChangeEn}
              className="w-full px-4 py-2 mt-1 border border-gray-300 rounded"
              placeholder="Enter description"
            />
          </div>
          {errors.en && <p className="text-red-500">{errors.en}</p>}
        </div>
      </div>

      <div className="flex justify-end gap-4 mt-6">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="px-6 py-2 text-gray-700 bg-gray-100 rounded hover:bg-gray-200"
        >
          Hủy bỏ
        </button>
        <button
          type="submit"
          className="px-6 py-2 text-white bg-blue-600 rounded hover:bg-blue-700"
        >
          Lưu dịch vụ
        </button>
      </div>
    </form>
  );
};

export default EditService;
