import React from 'react';
import { Table, Spin } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { ReceipterStatisticResponse } from '@/Interface/TRevenue';

interface DataType {
  key: string;
  receipter_name: string;
  total_order: number;
  total_revenue: number;
  momo: string; 
  cash: string;
}

interface ReceipterStatisticTableDataProps {
  dataSource?: { data: ReceipterStatisticResponse } ; 
  isLoading?: boolean;
}

const ReceipterStatisticTable: React.FC<ReceipterStatisticTableDataProps> = ({ dataSource, isLoading }) => {
  const transformData = (apiData: ReceipterStatisticResponse): DataType[] => {
    if (!apiData) return [];

    return Object.entries(apiData).map(([receipter_name, data], index) => ({
      key: `${index}`,
      receipter_name,
      total_order: data?.total_order ? parseInt(data.total_order, 10) : 0,
      total_revenue: data?.total_revenue ?? 0,
      cash: data?.cash != null ? `${data.cash.toLocaleString('vi-VN')} VND` : '0 VND',
      momo: data?.momo != null ? `${data.momo.toLocaleString('vi-VN')} VND` : '0 VND',
    }));
  };

  const tableData = dataSource?.data && Object.keys(dataSource.data).length > 0 ? transformData(dataSource.data) : [];

  const columns: ColumnsType<DataType> = [
    {
      title: 'Tên Thu Ngân',
      dataIndex: 'receipter_name',
      key: 'receipter_name',
      sorter: (a, b) => a.receipter_name.localeCompare(b.receipter_name),
    },
    {
      title: 'Tổng đơn bán được',
      dataIndex: 'total_order',
      key: 'total_order',
      sorter: (a, b) => a.total_order - b.total_order,
    },
    {
      title: 'Tổng Doanh thu',
      dataIndex: 'total_revenue',
      key: 'total_revenue',
      sorter: (a, b) => a.total_revenue - b.total_revenue,
      render: (value: number) => `${value.toLocaleString('vi-VN')} VND`, // Định dạng tiền tệ
    },
    {
      title: 'Tiền mặt',
      dataIndex: 'cash',
      key: 'cash',
      sorter: (a, b) => parseFloat(a.cash.replace(/[^\d]/g, '')) - parseFloat(b.cash.replace(/[^\d]/g, '')),
    },
    {
      title: 'Momo',
      dataIndex: 'momo',
      key: 'momo',
      sorter: (a, b) => parseFloat(a.momo.replace(/[^\d]/g, '')) - parseFloat(b.momo.replace(/[^\d]/g, '')),
    },
  ];

  return (
    <div className="relative">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-50">
          <Spin size="large" />
        </div>
      )}
      <Table
        dataSource={tableData}
        columns={columns}
        pagination={{ pageSize: 6 }}
        className="overflow-x-auto"
        rowKey="key"
        locale={{ emptyText: 'Không có dữ liệu' }}
      />
    </div>
  );
};

export default ReceipterStatisticTable;