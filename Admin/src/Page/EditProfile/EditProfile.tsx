import { useAuthStore } from '@/Store/auth';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button, Card, Typography, Space } from 'antd';
import type { EditUserRequest } from '@/Interface/TEditUser';
import { useUpdateAdminProfile } from './Hook/useUpdateProfile';
import { toast } from 'react-toastify';

const { Title, Text } = Typography;

const EditProfile: React.FC = () => {
  const navigate = useNavigate();
  const userName = useAuthStore((state) => state.userName);
  const user_id = useAuthStore((state) => state.user_id);
  const [form] = Form.useForm();
  const [submitted, setSubmitted] = useState(false);
  const { mutate, isPending, error } = useUpdateAdminProfile(user_id ?? '', {
    onSuccess: () => {
      setSubmitted(true);
      toast.success('Cập nhật hồ sơ thành công!');
      form.resetFields();
    },
    onError: (err) => {
      toast.error(err.response?.data.message || 'Cập nhật thất bại');
      setSubmitted(false);
    },
  });

  const handleSubmit = (values: EditUserRequest) => {
    mutate(values);
    console.log(submitted);
  };

  const handleBack = () => {
    navigate('/tickets');
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#f0f2f5' }}>
      <Card
        style={{ width: '100%', maxWidth: 500, padding: '24px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
        title={
          <Title level={3} style={{ textAlign: 'center', color: '#1d39c4' }}>
            Chỉnh sửa thông tin
          </Title>
        }
      >
<<<<<<< HEAD
        <Space direction="vertical" size="middle" style={{ width: '100%' }}>
          <Card style={{ background: '#fafafa', borderColor: '#e8e8e8' }}>
            <Space direction="vertical">
              <Text strong>Tên người dùng:</Text>
              <Text>{userName}</Text>
            </Space>
          </Card>

          <Form
            form={form}
            layout="vertical"
            onFinish={handleSubmit}
            initialValues={{ fullName: '', email: '' }}
          >
            <Form.Item
              label="Họ và Tên"
              name="fullName"
              rules={[
                { required: true, message: 'Họ và tên là bắt buộc.' },
              ]}
            >
              <Input placeholder="Nhập họ và tên ..." size="large" />
            </Form.Item>

            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: 'Email là bắt buộc.' },
                { type: 'email', message: 'Định dạng email không hợp lệ.' },
              ]}
            >
              <Input placeholder="Nhập email ..." size="large" />
            </Form.Item>

            <Form.Item>
              <Space style={{ width: '100%', justifyContent: 'space-between' }}>
                <Button
                  type="default"
                  onClick={handleBack}
                  size="large"
                >
                  Trở về trang chủ
                </Button>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={isPending}
                  size="large"
                >
                  {isPending ? 'Đang xử lý...' : 'Submit'}
                </Button>
              </Space>
            </Form.Item>
          </Form>

          {error && (
            <Text type="danger" style={{ textAlign: 'center', display: 'block' }}>
              Lỗi: {error.response?.data.message || 'Cập nhật thất bại'}
            </Text>
          )}
        </Space>
      </Card>
=======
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
            {/* <div>
              <span className="font-semibold text-indigo-700">User ID:</span>{" "}
              <span>{user_id}</span>
            </div> */}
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
            placeholder="    Nhập họ và tên ..."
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
            placeholder="   Nhập email ..."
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
>>>>>>> Huy
    </div>
  );
};

export default EditProfile;