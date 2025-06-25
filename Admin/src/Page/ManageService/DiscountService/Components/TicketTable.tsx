import React, { useState, useMemo } from 'react';
import { Radio, Checkbox } from 'antd';
import { useAuthStore } from '@/Store/auth';
import ServiceTable from '@/Components/Table/Servicetable';
import type { TServiceItem } from '@/Interface/TServiceItems';
import { useNavigate } from 'react-router-dom';
import Loading from '@/Components/Loading';
import { useService } from '../../Ticket/hook/usegetService';

const ServiceManager: React.FC = () => {
  const navigate = useNavigate();
  const languageId = useAuthStore((state) => state.id);

  const [typeOfCustomer, setTypeOfCustomer] = useState<'ADULT' | 'CHILDREN'>('ADULT');
  const [isAvailable, setIsAvailable] = useState(true);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const { data, isLoading, refetch } = useService(
    languageId ?? '',
    typeOfCustomer,
    isAvailable ? 'true' : 'false',
    page.toString(),
    limit.toString()
  );

  const services: TServiceItem[] = data?.data ?? [];

  const availabilityMap = useMemo(() => {
    const map: Record<string, boolean> = {};
    services.forEach((s) => {
      if (s.service_id) {
        map[s.service_id] = isAvailable;
      }
    });
    return map;
  }, [services, isAvailable]);

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
        <Radio.Group value={typeOfCustomer} onChange={(e) => setTypeOfCustomer(e.target.value)}>
          <Radio.Button value="ADULT">Adult</Radio.Button>
          <Radio.Button value="CHILDREN">Children</Radio.Button>
        </Radio.Group>

        <Checkbox checked={isAvailable} onChange={(e) => setIsAvailable(e.target.checked)}>
          Is Available
        </Checkbox>
      </div>

      {isLoading ? (
        <Loading />
      ) : (
        <ServiceTable
          data={services}
          showAddButton={true}
          onEdit={(id) => navigate(`/edit-discount/${id}`)}
          availabilityMap={availabilityMap}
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
