// EditProfile.tsx
import { useAuthStore } from '@/Store/auth';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import type { EditUserRequest } from '@/Interface/TEditUser';
import { useUpdateAdminProfile } from './Hook/useUpdateProfile';

const EditProfile: React.FC = () => {
  const navigate = useNavigate();
  const userName = useAuthStore((state) => state.userName);
  const user_id = useAuthStore((state) => state.user_id);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<{ fullName?: string; email?: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const { mutate, isPending, error } = useUpdateAdminProfile(user_id ?? '', {
    onSuccess: () => {
      setSubmitted(true);
      setErrors({});
      console.log('user-id after: ', user_id);
    },
    onError: (err) => {
      setErrors({ email: err.response?.data.message || 'Cập nhật thất bại' });
      setSubmitted(false);
    },
  });

  const validate = () => {
    const newErrors: { fullName?: string; email?: string } = {};
    if (!fullName.trim()) newErrors.fullName = 'Họ và tên là bắt buộc.';
    if (!email.trim()) newErrors.email = 'Email là bắt buộc.';
    else if (!emailRegex.test(email)) newErrors.email = 'Định dạng email không hợp lệ.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      const body: EditUserRequest = { fullName, email };
      mutate(body);
    } else {
      setSubmitted(false);
    }
  };

  const handleBack = () => {
<<<<<<< HEAD
    navigate('/dashboard');
=======
    navigate("/tickets");
>>>>>>> Nam
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-8 bg-gradient-to-br from-slate-50 to-indigo-100">
      <form
        onSubmit={handleSubmit}
        className="relative bg-white px-12 py-14 rounded-3xl shadow-2xl min-w-[440px] w-full max-w-lg"
      >
        <button
          type="button"
          onClick={handleBack}
          className="mb-[3rem] left-6 top-6 bg-slate-100 text-indigo-800 border-none rounded-lg px-5 py-2 font-medium cursor-pointer text-base shadow-md hover:bg-slate-200 transition"
        >
          Trở về trang chủ
        </button>
        <h2 className="text-3xl font-bold tracking-wide text-center text-indigo-900 mb-9">
          Chỉnh sửa thông tin
        </h2>
        {/* User Info Section */}
        <div className="p-5 mb-8 border border-indigo-100 rounded-xl bg-indigo-50">
          <div className="flex flex-col gap-2 text-base text-gray-700">
<<<<<<< HEAD
            <div>
              <span className="font-semibold text-indigo-700">User ID:</span> <span>{user_id}</span>
            </div>
=======
            {/* <div>
              <span className="font-semibold text-indigo-700">User ID:</span>{" "}
              <span>{user_id}</span>
            </div> */}
>>>>>>> Nam
            <div>
              <span className="font-semibold text-indigo-700">Tên người dùng:</span>{' '}
              <span>{userName}</span>
            </div>
          </div>
        </div>
        <div className="mb-8">
          <label className="text-lg font-medium text-gray-600">Họ và Tên</label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={`w-full py-4 mt-3 rounded-xl border-2 outline-none text-lg transition ${
              errors.fullName ? 'border-red-500' : 'border-slate-300'
            }`}
            placeholder="Nhập họ và tên ..."
          />
          {errors.fullName && <div className="mt-2 text-base text-red-500">{errors.fullName}</div>}
        </div>
        <div className="mb-9">
          <label className="text-lg font-medium text-gray-600">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`w-full py-4 mt-3 rounded-xl border-2 outline-none text-lg transition ${
              errors.email ? 'border-red-500' : 'border-slate-300'
            }`}
            placeholder="Nhập email ..."
          />
          {errors.email && <div className="mt-2 text-base text-red-500">{errors.email}</div>}
        </div>
        <button
          type="submit"
          disabled={isPending}
          className="w-full py-4 text-xl font-semibold text-white transition border-none shadow-lg cursor-pointer bg-gradient-to-r from-indigo-500 to-indigo-400 rounded-xl hover:from-indigo-600 hover:to-indigo-500 disabled:opacity-50"
        >
          {isPending ? 'Đang xử lý...' : 'Submit'}
        </button>
        {submitted && (
          <div className="mt-6 text-lg font-medium text-center text-green-600">
            Cập nhật hồ sơ thành công!
          </div>
        )}
        {error && (
          <div className="mt-6 text-lg font-medium text-center text-red-600">
            Lỗi: {error.response?.data.message || 'Cập nhật thất bại'}
          </div>
        )}
      </form>
    </div>
  );
};

export default EditProfile;
