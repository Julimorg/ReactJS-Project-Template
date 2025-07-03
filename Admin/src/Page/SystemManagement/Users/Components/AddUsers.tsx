import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreateUser } from '../Hook/useCreateUser';
import type { DevRegisterRequest } from '@/Interface/TDevRegister';
import { toast } from 'react-toastify';
import Loading from '@/Components/Loading';
import type { AxiosError } from 'axios';

const AddUsers = () => {
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Partial<DevRegisterRequest>>({});
  const initialFormState: DevRegisterRequest = {
    username: '',
    email: '',
    fullname: '',
    password: '',
    role: '',
  };
  const [form, setForm] = useState<DevRegisterRequest>(initialFormState);

  const { mutate, isPending } = useCreateUser({
    onSuccess: () => {
      toast.success('Tạo người dùng thành công!');
      navigate('/users');
      setForm(initialFormState);
    },
    onError: (err: AxiosError<{message?: string }>) => {
      const errorMessage = err.response?.data || 'Đã có lỗi xảy ra khi tạo người dùng!';
      toast.error(`${errorMessage}`);
      setForm(initialFormState);
      console.log(err);
    },
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Partial<DevRegisterRequest> = {};

    if (!form.username) newErrors.username = 'Vui lòng nhập tên người dùng';
    if (!form.email) newErrors.email = 'Vui lòng nhập email';
    if (!form.fullname) newErrors.fullname = 'Vui lòng nhập họ và tên';
    if (!form.password) newErrors.password = 'Vui lòng nhập mật khẩu';
    if (!form.role) newErrors.role = 'Vui lòng chọn vai trò';

    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      mutate(form);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-[700px] bg-white p-6 rounded-lg shadow-lg mx-auto">
      {isPending && <Loading />}
      <h2 className="text-center text-xl font-semibold mb-6">Thêm người dùng mới</h2>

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
          {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username}</p>}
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
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium mb-1">
            Họ và tên <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="fullname"
            value={form.fullname}
            onChange={handleChange}
            placeholder="Nhập họ và tên"
            className={`w-full px-3 py-2 border rounded-md ${
              errors.fullname ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.fullname && <p className="text-red-500 text-xs mt-1">{errors.fullname}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Mật khẩu <span className="text-red-500">*</span>
          </label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Nhập mật khẩu"
            className={`w-full px-3 py-2 border rounded-md ${
              errors.password ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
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
            {/* <option value="ADMIN">ADMIN</option> */}
            <option value="RECEIPTER">RECEIPTER</option>
          </select>
          {errors.role && <p className="text-red-500 text-xs mt-1">{errors.role}</p>}
        </div>

        {/* <div>
          <label className="block text-sm font-medium mb-1">Mô tả</label>
          <input
            type="text"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Nhập mô tả"
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div> */}
      </div>

      <div className="flex justify-end gap-4">
        <button
          type="button"
          onClick={() => navigate('/users')}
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
  );
};

export default AddUsers;
