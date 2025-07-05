import React from 'react';
import { Table, Button } from 'antd';
import { useNavigate } from 'react-router-dom';

interface User {
  id: string;
  userName: string;
  email: string;
  roles: string[];
  is_Active: boolean;
}

const mockUsers: User[] = [
  {
    id: '1',
    userName: 'Nguyễn Văn A',
    email: 'a@example.com',
    roles: ['ADMIN'],
    is_Active: true,
  },
  {
    id: '2',
    userName: 'Trần Thị B',
    email: 'b@example.com',
    roles: ['Receptionist'],
    is_Active: false,
  },
  {
    id: '3',
    userName: 'Lê Văn C',
    email: 'c@example.com',
    roles: ['USER'],
    is_Active: true,
  },
];

const UserTableSimple = () => {
  const navigate = useNavigate();

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 100,
    },
    {
      title: 'Tên',
      dataIndex: 'userName',
      key: 'userName',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Vai trò',
      dataIndex: 'roles',
      key: 'roles',
      render: (roles: string[]) => roles.join(', '),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'is_Active',
      key: 'is_Active',
      render: (active: boolean) => (active ? 'Hoạt động' : 'Không hoạt động'),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={mockUsers}
      rowKey="id"
      pagination={{ pageSize: 5 }}
      bordered
      title={() => (
        <Button type="primary" onClick={() => navigate('/add-user')}>
          Thêm người dùng
        </Button>
      )}
    />
  );
};

export default UserTableSimple;
