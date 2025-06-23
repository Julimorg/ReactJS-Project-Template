import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const EditUsers = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: '',
    email: '',
    fullName: '',
    password: '',
    role: '',
    description: '',
  });

  const [errors, setErrors] = useState<Partial<typeof form>>({});
  const [showResetModal, setShowResetModal] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Partial<typeof form> = {};

    if (!form.username) newErrors.username = 'Vui lòng nhập tên người dùng';
    if (!form.email) newErrors.email = 'Vui lòng nhập email';
    if (!form.fullName) newErrors.fullName = 'Vui lòng nhập họ và tên';
    if (!form.password) newErrors.password = 'Vui lòng nhập mật khẩu';
    if (!form.role) newErrors.role = 'Vui lòng chọn vai trò';

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log('Dữ liệu gửi:', form);
      // Gửi dữ liệu đến API
    }
  };

  const handleResetPassword = () => {
    if (confirmReset) {
      console.log('Reset mật khẩu được xác nhận');
      setShowResetModal(false);
      setConfirmReset(false);
    }
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="w-[700px] bg-white p-6 rounded-lg shadow-lg mx-auto relative"
      >
        <h2 className="text-center text-xl font-semibold mb-6">
          Chỉnh sửa thông tin
        </h2>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Tên người dùng <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Nhập tên người dùng"
              className={`w-full px-3 py-2 border rounded-md ${
                errors.username ? 'border-red-500' : 'border-gray-300'
              }`}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Nhập email"
              className={`w-full px-3 py-2 border rounded-md ${
                errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Vai trò <span className="text-red-500">*</span>
            </label>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md ${
                errors.role ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Chọn loại vai trò</option>
              <option value="Receptionist">Receptionist</option>
              <option value="Accountant">Accountant</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Họ và tên <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              placeholder="Nhập họ và tên"
              className={`w-full px-3 py-2 border rounded-md ${
                errors.fullName ? 'border-red-500' : 'border-gray-300'
              }`}
            />
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-1">Mô tả</label>
          <input
            type="text"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Nhập mô tả"
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>

        <div className="flex justify-between items-center">
          <button
            type="button"
            onClick={() => setShowResetModal(true)}
            className="bg-red-100 text-red-700 px-4 py-2 rounded-md border border-red-200 hover:bg-red-200"
          >
            Reset password
          </button>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => navigate('/users')}
              className="px-5 py-2 border rounded-md text-gray-800 bg-white hover:bg-gray-100"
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
        </div>
      </form>

      {/* Modal reset password */}
      {showResetModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-[400px] shadow-md">
            <h3 className="text-lg font-semibold mb-3">Xác nhận reset password</h3>
            <p className="text-sm text-gray-700 mb-4">
              Bạn có chắc chắn muốn reset password không?<br />
              Hành động này không thể hoàn tác.
            </p>

            <div className="flex items-center mb-4">
              <input
                type="checkbox"
                id="confirmReset"
                checked={confirmReset}
                onChange={() => setConfirmReset(prev => !prev)}
                className="mr-2"
              />
              <label htmlFor="confirmReset" className="text-sm">
                Tôi đồng ý reset password
              </label>
            </div>

            <div className="flex justify-end gap-3">
              <button
                className="px-4 py-2 bg-gray-100 text-gray-800 rounded-md hover:bg-gray-200"
                onClick={() => {
                  setShowResetModal(false);
                  setConfirmReset(false);
                }}
              >
                Hủy bỏ
              </button>
              <button
                disabled={!confirmReset}
                className={`px-4 py-2 rounded-md text-white ${
                  confirmReset
                    ? 'bg-red-600 hover:bg-red-700'
                    : 'bg-red-300 cursor-not-allowed'
                }`}
                onClick={handleResetPassword}
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default EditUsers;
