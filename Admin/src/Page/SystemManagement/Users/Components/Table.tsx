
import { useNavigate } from 'react-router-dom';
import { Table, Button, Input, Tag, Space, Typography } from 'antd';
import { EditFilled } from '@ant-design/icons';
import type { GetUserData } from '@/Interface/TGetUser';
import type { ColumnsType } from 'antd/es/table';
import { useState } from 'react';
import { useGetUser } from '../Hook/useGetUser';


const { Text } = Typography;

const UserTable = () => {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState('');

  const { data: userResponse, isLoading, error } = useGetUser();

  //? Dữ liệu user (mặc định rỗng nếu chưa fetch)
  const users: GetUserData[] = userResponse?.data || [];

  
  const filteredData = users.filter(
    (user) =>
      user.userName?.toLowerCase().includes(searchText.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchText.toLowerCase())
  );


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
      render: (userName) => userName || 'N/A',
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
      render: (role: string[] | undefined) => (role?.length ? role.join(', ') : 'N/A'),
      filters: [
        { text: 'ADMIN', value: 'ADMIN' },
        { text: 'RECEIPTER', value: 'RECEIPTER' },
      ],
      onFilter: (value, record) => record.roles?.includes(value as string) || false,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'is_Active',
      key: 'is_Active',
      render: (isActive: boolean | null | undefined) => (
        <Tag color={isActive ? 'green' : 'red'}>
          {isActive ? 'Hoạt động' : 'Ngừng hoạt động'}
        </Tag>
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
      width: 150,
      render: (_, record) => (
        <Space size="middle">
          <Button
            type="link"
            icon={<EditFilled />}
            onClick={() => navigate(`/settings-users/${record.id}`)}
            title="Chỉnh sửa"
          />
        </Space>
      ),
    },
  ];

  return (
    <div className="p-4 bg-white border rounded-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Quản lý người dùng</h2>
        <Button
          type="primary"
          onClick={() => navigate('/add-users')}
          icon={<span>+</span>}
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
        <Text type="danger" className="mb-4 block">
          Đã có lỗi xảy ra khi tải danh sách người dùng.
        </Text>
      )}

      <Table
        columns={columns}
        dataSource={filteredData}
        rowKey="id"
        pagination={{ pageSize: 10 }}
        scroll={{ x: 'max-content' }}
        locale={{ emptyText: 'Không có dữ liệu' }}
        loading={isLoading}
      />
    </div>
  );
};

export default UserTable;