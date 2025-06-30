import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { docApi } from '@/Api/docApi';
import { toast } from 'react-toastify';
import type { AxiosError } from 'axios';

const EditUsers = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const userId = location.state?.userId;

  const [isActive, setIsActive] = useState(true);
  const [loading, setLoading] = useState(false);

  // useEffect(() => {
  //   if (!userId) {
  //     toast.error('Không tìm thấy ID người dùng!');
  //     navigate('/users');
  //     return;
  //   }

  //   const fetchUser = async () => {
  //     try {
  //       setLoading(true);
  //       const data = await docApi.GetUserById(userId);
  //       setIsActive(data.is_Active ?? true);
  //     } catch (error) {
  //       console.error('Lỗi khi lấy user theo id:', error);
  //       toast.error('Không tải được dữ liệu người dùng!');
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchUser();
  // }, [userId, navigate]);
  

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      await docApi.ChangeUserStatus(userId, isActive);
      toast.success('Cập nhật trạng thái người dùng thành công!');
      navigate('/users');
    } catch (error) {
      const err = error as AxiosError<{ message?: string }>;
      const errorMessage = err.response?.data?.message || 'Cập nhật thất bại, vui lòng thử lại.';
      toast.error(errorMessage);
      console.error('Lỗi cập nhật trạng thái:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-[400px] bg-white p-6 rounded-lg shadow-lg mx-auto">
      <h2 className="text-center text-xl font-semibold mb-6">Chỉnh sửa thông tin</h2>

      {loading && <p className="mb-4 text-center">Đang tải dữ liệu...</p>}

      <div className="mb-6">
        <label className="block text-sm font-medium mb-1">Trạng thái hoạt động</label>
        <select
          name="is_Active"
          value={isActive ? 'true' : 'false'}
          onChange={(e) => setIsActive(e.target.value === 'true')}
          className="w-full px-3 py-2 border rounded-md"
        >
          <option value="true">Hoạt động</option>
          <option value="false">Không hoạt động</option>
        </select>
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={() => navigate('/users')}
          className="px-5 py-2 border rounded-md text-gray-800 bg-white hover:bg-gray-100"
        >
          Hủy bỏ
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2 bg-blue-700 text-white rounded-md hover:bg-blue-800"
        >
          Lưu lại
        </button>
      </div>
    </form>
  );
};

export default EditUsers;
