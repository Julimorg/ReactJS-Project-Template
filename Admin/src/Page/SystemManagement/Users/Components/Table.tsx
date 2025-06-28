import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Table, Button, Input, Tag, Space, Typography } from 'antd';
import { EditFilled } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

import { useGetUser } from '../Hook/useGetUser';
import { docApi } from '@/Api/docApi';
import type { GetUserData } from '@/Interface/TGetUser';
import { toast } from 'react-toastify';
const { Text } = Typography;

const UserTable = () => {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState('');
  const [resetModal, setResetModal] = useState({ visible: false, userId: '', confirm: false });
  const [resetLoading, setResetLoading] = useState(false);

  const { data: userResponse, isLoading, error } = useGetUser();

  // Dữ liệu user (mặc định rỗng nếu chưa fetch)
  const users: GetUserData[] = userResponse?.data || [];

  const filteredUsers = users.filter((user) =>
    [user.userName, user.email].join(' ').toLowerCase().includes(searchText.toLowerCase())
  );

  const handleResetPassword = async () => {
    if (!resetModal.confirm || !resetModal.userId) return;
    try {
      setResetLoading(true);
      await docApi.UpdateUser(resetModal.userId, { password: '123456' });
      toast.success(' Reset mật khẩu thành công! Mật khẩu mới là: 123456');
      setResetModal({ visible: false, userId: '', confirm: false });
    } catch (err) {
      console.error('Reset password failed:', err);
      toast('Reset mật khẩu thất bại!');
    } finally {
      setResetLoading(false);
    }
  };

  const columns: ColumnsType<GetUserData> = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 100,
      render: (id) => id || 'N/A',
    },
    {
      title: 'Tên',
      dataIndex: 'userName',
      key: 'userName',
      sorter: (a, b) => (a.userName || '').localeCompare(b.userName || ''),
      render: (name) => name || 'N/A',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      sorter: (a, b) => (a.email || '').localeCompare(b.email || ''),
      render: (email) => email || 'N/A',
    },
    {
      title: 'Vai trò',
      dataIndex: 'roles',
      key: 'roles',
      render: (roles) => (roles?.length ? roles.join(', ') : 'N/A'),
      filters: [
        { text: 'ADMIN', value: 'ADMIN' },
        { text: 'Receptionist', value: 'Receptionist' },
      ],
      onFilter: (value, record) => record.roles?.includes(value as string) || false,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'is_Active',
      key: 'is_Active',
      render: (active) => (
        <Tag color={active ? 'green' : 'red'}>{active ? 'Hoạt động' : 'Ngừng hoạt động'}</Tag>
      ),
      filters: [
        { text: 'Hoạt động', value: true },
        { text: 'Ngừng hoạt động', value: false },
      ],
      onFilter: (value, record) => record.is_Active === value,
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 200,
      render: (_, record) => {
        const role = record.roles?.[0];
        return (
          <Space size="middle">
            <Button
              type="link"
              icon={<EditFilled />}
              title="Chỉnh sửa"
              onClick={() => navigate('/settings-users', { state: { userId: record.id } })}
            />
            {role !== 'Receptionist' && (
              <Button
                type="link"
                disabled={role === 'ADMIN' || role === 'SUPERADMIN'}
                onClick={() =>
                  setResetModal({ visible: true, userId: record.id || '', confirm: false })
                }
              >
                Reset mật khẩu
              </Button>
            )}
          </Space>
        );
      },
    },
  ];

  return (
    <div className="p-4 bg-white border rounded-md">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Quản lý người dùng</h2>
        <Button
          onClick={() => navigate('/add-users')}
          icon={<span>+</span>}
          style={{
            backgroundColor: 'rgb(0, 79, 210)',
            borderColor: 'rgb(0, 79, 210)',
            color: '#fff',
          }}
        >
          Thêm người dùng
        </Button>
      </div>

      <Input.Search
        placeholder="Tìm kiếm theo tên hoặc email..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        style={{ marginBottom: 16, maxWidth: 300 }}
        allowClear
      />

      {error && (
        <Text type="danger" className="block mb-4">
          Đã có lỗi xảy ra khi tải danh sách người dùng.
        </Text>
      )}

      <Table
        columns={columns}
        dataSource={filteredUsers}
        rowKey="id"
        pagination={{ pageSize: 5 }}
        scroll={{ x: 'max-content' }}
        locale={{ emptyText: 'Không có dữ liệu' }}
        loading={isLoading}
      />

      {resetModal.visible && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-[400px] shadow-md">
            <h3 className="text-lg font-semibold mb-3">Xác nhận reset mật khẩu</h3>
            <p className="text-sm text-gray-700 mb-4">
              Bạn có chắc chắn muốn reset mật khẩu người dùng này không?
              <br />
              Hành động này không thể hoàn tác.
            </p>

            <div className="flex items-center mb-4">
              <input
                type="checkbox"
                id="confirmReset"
                checked={resetModal.confirm}
                onChange={() => setResetModal((prev) => ({ ...prev, confirm: !prev.confirm }))}
                className="mr-2"
              />
              <label htmlFor="confirmReset" className="text-sm">
                Tôi đồng ý reset password
              </label>
            </div>

            <div className="flex justify-end gap-3">
              <button
                className="px-4 py-2 bg-gray-100 text-gray-800 rounded-md hover:bg-gray-200"
                onClick={() => setResetModal({ visible: false, userId: '', confirm: false })}
              >
                Hủy bỏ
              </button>
              <button
                disabled={!resetModal.confirm}
                className={`px-4 py-2 rounded-md text-white ${
                  resetModal.confirm
                    ? 'bg-red-600 hover:bg-red-700'
                    : 'bg-red-300 cursor-not-allowed'
                }`}
                onClick={handleResetPassword}
              >
                {resetLoading ? 'Đang reset...' : 'Reset'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserTable;
