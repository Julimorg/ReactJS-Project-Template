import { useState } from 'react';
import { docApi } from '@/Api/docApi';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const ChangeInformation = () => {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleCancel = () => {
    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');
    navigate('/tickets');
  };

  const handleSave = async () => {
    if (newPassword.length < 6) {
      toast.error('Mật khẩu mới phải có ít nhất 6 ký tự.');
      return;
    }

    if (!oldPassword || !newPassword || !confirmPassword) {
      toast.error('Vui lòng điền đầy đủ thông tin.');
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error('Mật khẩu xác nhận không trùng khớp.');
      return;
    }

    try {
      setLoading(true);
      await docApi.ChangePassword({
        oldPassword,
        newPassword,
        confirmPassword,
      });
      toast.success('Đổi mật khẩu thành công!');
      handleCancel();
    } catch (err) {
      console.error('Lỗi đổi mật khẩu:', err);
      toast.error('Đổi mật khẩu thất bại. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md border border-gray-300">
      <h2 className="text-lg font-semibold text-center mb-4">Đổi mật khẩu</h2>

      <div className="space-y-4">
        <InputField
          label="Mật khẩu cũ"
          type="password"
          value={oldPassword}
          onChange={setOldPassword}
        />

        <InputField
          label="Mật khẩu mới"
          type="password"
          value={newPassword}
          onChange={setNewPassword}
        />

        <InputField
          label="Xác nhận mật khẩu"
          type="password"
          value={confirmPassword}
          onChange={setConfirmPassword}
        />
      </div>

      <hr className="my-6" />

      <p className="text-center text-gray-400 font-semibold mb-6">Chỉnh sửa thông tin của bạn</p>

      <div className="flex justify-end gap-3">
        <button
          onClick={handleCancel}
          className="px-4 py-2 text-gray-800 bg-white border border-gray-400 rounded-md hover:bg-gray-100"
        >
          Hủy bỏ
        </button>
        <button
          onClick={handleSave}
          disabled={loading}
          className="px-4 py-2 rounded-md text-white bg-blue-600 hover:bg-blue-700"
        >
          {loading ? 'Đang lưu...' : 'Lưu lại'}
        </button>
      </div>
    </div>
  );
};

export default ChangeInformation;

const InputField = ({
  label,
  value,
  onChange,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  type?: string;
}) => (
  <div className="flex items-center">
    <label className="w-1/3 text-sm font-semibold text-gray-800">{label}</label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="flex-1 px-4 py-2 rounded-md shadow-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
    />
  </div>
);
