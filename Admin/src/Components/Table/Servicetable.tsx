import React, { useState, useMemo } from 'react';
import { Table, Tag, Button, Input } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import type { TServiceItem } from '@/Interface/TServiceItems';

interface ServiceTableProps {
  data: TServiceItem[];
  customColumns?: ColumnsType<TServiceItem>;
  showAddButton?: boolean;
  onAdd?: () => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  showImage?: boolean;
}

const ServiceTable: React.FC<ServiceTableProps> = ({
  data,
  customColumns,
  showAddButton = false,
  onAdd,
  onEdit,
  onDelete,
  showImage = true,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = useMemo(() => {
    if (!searchTerm) return data;
    return data.filter((item) =>
      item.service_name?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [data, searchTerm]);

  const defaultColumns: ColumnsType<TServiceItem> = [
    {
      title: 'Mã dịch vụ',
      dataIndex: 'service_id',
      key: 'service_id',
    },
    {
      title: 'Tên dịch vụ',
      dataIndex: 'service_name',
      key: 'service_name',
    },
    {
      title: 'Loại dịch vụ',
      dataIndex: 'service_type',
      key: 'service_type',
    },
    {
      title: 'Giá gốc',
      dataIndex: 'origin_price',
      key: 'origin_price',
      render: (price: number) => `${price.toLocaleString()} VND`,
    },
    {
      title: 'Mô tả',
      dataIndex: 'service_description',
      key: 'service_description',
    },
    ...(showImage
      ? [
          {
            title: 'Hình ảnh',
            dataIndex: 'image',
            key: 'image',
            render: (url: string) => (
              <img src={url} alt="Dịch vụ" style={{ width: 50, height: 50, objectFit: 'cover' }} />
            ),
          },
        ]
      : []),
    {
      title: 'Combo',
      dataIndex: 'is_Combo',
      key: 'is_Combo',
      render: (combo: boolean) =>
        combo ? <Tag color="green">Có</Tag> : <Tag color="red">Không</Tag>,
    },
    {
      title: 'Giảm giá',
      key: 'discount',
      render: (_, record) =>
        record.discount_type === 'PERCENTAGE' ? (
          <Tag color="orange">{record.discount_value_another}%</Tag>
        ) : (
          <Tag color="gray">Không</Tag>
        ),
    },
    {
      title: 'Giá sau giảm',
      key: 'discount_price',
      render: (_, record) =>
        record.discount_price ? (
          <span style={{ color: 'green' }}>{record.discount_price.toLocaleString()} VND</span>
        ) : (
          ''
        ),
    },
    {
      title: 'Thao tác',
      key: 'actions',
      render: (_, record) => (
        <div style={{ display: 'flex', gap: 8 }}>
          {onEdit && (
            <Button
              icon={<EditOutlined />}
              type="text"
              onClick={() => onEdit?.(record.service_id!)}
            />
          )}
          {onAdd && <Button icon={<PlusOutlined />} type="text" onClick={onAdd} />}
          {onDelete && (
            <Button
              icon={<DeleteOutlined />}
              type="text"
              danger
              onClick={() => onDelete(record.service_id!)}
            />
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        {showAddButton && onAdd && (
          <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
            Thêm dịch vụ
          </Button>
        )}
        <Input.Search
          placeholder="Tìm kiếm tên dịch vụ..."
          allowClear
          onChange={(e) => setSearchTerm(e.target.value)}
          size="large"
          style={{ width: 600 }}
        />
      </div>

      <Table
        dataSource={filteredData}
        columns={customColumns ?? defaultColumns}
        rowKey="service_id"
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
};

export default ServiceTable;
