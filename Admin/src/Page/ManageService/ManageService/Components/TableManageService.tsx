import React, { useState, useMemo, useEffect } from 'react';
import { Radio, Checkbox, Spin } from 'antd';
import { useAuthStore } from '@/Store/auth';
import ServiceTable from '@/Components/Table/Servicetable';
import type { TServiceItem } from '@/Interface/TServiceItems';
import { useService } from '../../Ticket/hook/usegetService';

const ServiceManager: React.FC = () => {
  const languageId = useAuthStore((state) => state.id);

  const [typeOfCustomer, setTypeOfCustomer] = useState<'ADULT' | 'CHILDREN'>('ADULT');
  const [isAvailable, setIsAvailable] = useState(true);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  useEffect(() => {
    setPage(1);
  }, [typeOfCustomer, isAvailable]);

  const { data, isLoading } = useService(
    languageId ?? '',
    typeOfCustomer,
    isAvailable ? 'true' : 'false',
    page.toString(),
    limit.toString()
  );

  const services: TServiceItem[] = data?.data ?? [];

  const customColumns = useMemo(
    () => [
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
      {
        title: 'Hình ảnh',
        dataIndex: 'image',
        key: 'image',
        render: (url: string) => (
          <img src={url} alt="Dịch vụ" style={{ width: 50, height: 50, objectFit: 'cover' }} />
        ),
      },
      {
        title: 'Combo',
        dataIndex: 'is_Combo',
        key: 'is_Combo',
        render: (combo: boolean) =>
          combo ? (
            <span style={{ color: 'green' }}>Có</span>
          ) : (
            <span style={{ color: 'red' }}>Không</span>
          ),
      },
      {
        title: 'Giảm giá',
        key: 'discount',
        render: (_: any, record: TServiceItem) =>
          record.discount_type === 'PERCENTAGE' ? (
            <span style={{ color: 'orange' }}>{record.discount_value_vnd}%</span>
          ) : (
            <span style={{ color: 'gray' }}>Không</span>
          ),
      },
      {
        title: 'Giá sau giảm',
        key: 'discount_price',
        render: (_: any, record: TServiceItem) =>
          record.discount_price ? (
            <span style={{ color: 'green' }}>{record.discount_price.toLocaleString()} VND</span>
          ) : (
            ''
          ),
      },
    ],
    []
  );

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
        <Radio.Group value={typeOfCustomer} onChange={(e) => setTypeOfCustomer(e.target.value)}>
          <Radio.Button value="ADULT">Người Lớn</Radio.Button>
          <Radio.Button value="CHILDREN">Trẻ Em</Radio.Button>
        </Radio.Group>

        <Checkbox checked={isAvailable} onChange={(e) => setIsAvailable(e.target.checked)}>
          Vé Đang Hoạt Động
        </Checkbox>
      </div>

      {isLoading ? (
        <Spin tip="Đang tải dữ liệu..." />
      ) : (
        <ServiceTable
          data={services}
          customColumns={customColumns}
          showAddButton={false}
          pagination={{
            current: page,
            pageSize: limit,
            total: data?.totalRecords ?? 0,
            showSizeChanger: true,
            onChange: (newPage, newLimit) => {
              setPage(newPage);
              setLimit(newLimit);
            },
          }}
        />
      )}
    </div>
  );
};

export default ServiceManager;
