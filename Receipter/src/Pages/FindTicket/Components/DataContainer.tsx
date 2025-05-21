import React from 'react';
import { Button, Space, Table } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import type { TableProps } from 'antd';

interface DataType {
    key: string;
    contractID: string;
    phoneNum: string;
    userName: string;
    dateTime: string;
    totalPrice: number;
    checkout: string;
}

const columns: TableProps<DataType>['columns'] = [
    {
        title: 'Mã Giao Dịch',
        dataIndex: 'contractID',
        key: 'contractID', //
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
        render: (value: number) => value.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' }), // Định dạng tiền tệ
    },
    {
        title: 'Thanh Toán',
        dataIndex: 'checkout',
        key: 'checkout',
    },
    {
        title: 'Hình Thức',
        key: 'action',
        //? Button View detail ở đây
        render: (_, record) => (
            <Space size="middle">
                <Button
                    type="link"
                    icon={<EditOutlined />}
                    onClick={() => console.log(`Editing ${record.userName} -- `)}
                />
            </Space>
        ),
    },
];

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
        key: '1',
        contractID: '#30312331',
        phoneNum: '0935459488',
        userName: 'Phong Tran',
        dateTime: '13/05/2022, 15:33:43',
        totalPrice: 34.41,
        checkout: 'MOMO',
    },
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
        key: '1',
        contractID: '#30312331',
        phoneNum: '0935459488',
        userName: 'Phong Tran',
        dateTime: '13/05/2022, 15:33:43',
        totalPrice: 34.41,
        checkout: 'MOMO',
    },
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
        key: '1',
        contractID: '#30312331',
        phoneNum: '0935459488',
        userName: 'Phong Tran',
        dateTime: '13/05/2022, 15:33:43',
        totalPrice: 34.41,
        checkout: 'MOMO',
    },
];

const DataContainer: React.FC = () => {
    return <Table<DataType> columns={columns} dataSource={data} />;
};

export default DataContainer;