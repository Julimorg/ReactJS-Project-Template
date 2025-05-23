import React from 'react';
import { Button, Space, Table } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import type { TableProps } from 'antd';
import { useNavigate } from 'react-router-dom';

interface DataType {
  key: string;
  contractID: string;
  phoneNum: string;
  userName: string;
  dateTime: string;
  totalPrice: number;
  checkout: string;
}

const DataAfterShift: React.FC = () => {
  const navigate = useNavigate();

  //? Do React Router URL ko nhận biết được # nên phải bỏ nó đi
  const handleViewDetail = (contractID: string) => {
    const cleanContractID = contractID.replace('#', '');
    navigate(`/find-ticket/detail-ticket/${cleanContractID}`, { replace: true }); 
  }; 

  const data: DataType[] = [
    {
      key: '1',
      contractID: '#30312331',
      phoneNum: '0935459488',
      userName: 'Phong Tran',
      dateTime: '13/05/2022, 15:33:43',
      totalPrice: 34.41,
      checkout: 'MOMO',
    },
    {
      key: '2',
      contractID: '#303123312',
      phoneNum: '0935459488',
      userName: 'Phong Tran',
      dateTime: '13/05/2022, 15:33:43',
      totalPrice: 34.41,
      checkout: 'MOMO',
    },
    {
      key: '3',
      contractID: '#30312333',
      phoneNum: '0935459488',
      userName: 'Phong Tran',
      dateTime: '13/05/2022, 15:33:43',
      totalPrice: 34.41,
      checkout: 'MOMO',
    },
    {
      key: '4',
      contractID: '#303123314',
      phoneNum: '0935459488',
      userName: 'Phong Tran',
      dateTime: '13/05/2022, 15:33:43',
      totalPrice: 34.41,
      checkout: 'MOMO',
    },
    {
      key: '5',
      contractID: '#303123315',
      phoneNum: '0935459488',
      userName: 'Phong Tran',
      dateTime: '13/05/2022, 15:33:43',
      totalPrice: 34.41,
      checkout: 'MOMO',
    },
    {
      key: '6',
      contractID: '#303123316',
      phoneNum: '0935459488',
      userName: 'Phong Tran',
      dateTime: '13/05/2022, 15:33:43',
      totalPrice: 34.41,
      checkout: 'MOMO',
    },
  ];

  const columns: TableProps<DataType>['columns'] = [
    {
      title: 'Mã Giao Dịch',
      dataIndex: 'contractID',
      key: 'contractID', 
      render: (text: string) => <a>{text}</a>,
    },
    {
      title: 'Số Điện Thoại',
      dataIndex: 'phoneNum',
      key: 'phoneNum',
    },
    {
      title: 'Khách Hàng',
      dataIndex: 'userName',
      key: 'userName',
    },
    {
      title: 'Thời gian',
      dataIndex: 'dateTime',
      key: 'dateTime',
      render: (text: string) => text,
    },
    {
      title: 'Tổng tiền',
      dataIndex: 'totalPrice',
      key: 'totalPrice',
      render: (value: number) =>
        value.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' }), // Định dạng tiền tệ
    },
    {
      title: 'Thanh Toán',
      dataIndex: 'checkout',
      key: 'checkout',
    },
    {
      title: 'Hình Thức',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleViewDetail(record.contractID)}
          />
        </Space>
      ),
    },
  ];

  return <Table<DataType> columns={columns} dataSource={data} />;
};

export default DataAfterShift;
