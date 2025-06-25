import React, { useState } from 'react';
import { Radio, Checkbox, Spin, message } from 'antd';
import { useAuthStore } from '@/Store/auth';

import ServiceTable from '@/Components/Table/Servicetable';
import type { TServiceItem } from '@/Interface/TServiceItems';
import { useNavigate } from 'react-router-dom';
import { useService } from '../../Ticket/hook/usegetService';
import DeleteServiceModal from '../../Ticket/Components/DeletaServiceModal';

const ServiceNotApplicable: React.FC = () => {
  const navigate = useNavigate();
  const languageId = useAuthStore((state) => state.id);
  const [typeOfCustomer, setTypeOfCustomer] = useState<'ADULT' | 'CHILDREN'>('ADULT');
  const [isAvailable, setIsAvailable] = useState(true);

  const { data, isLoading, refetch } = useService(
    languageId ?? '',
    typeOfCustomer,
    isAvailable ? 'true' : 'false'
  );

  const services: TServiceItem[] = Array.isArray(data) ? data : [];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<TServiceItem | null>(null);

  const handleDelete = (service: TServiceItem) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!selectedService) return;

    try {
      // 🔧 TODO: Gọi API xóa tại đây
      // await deleteServiceAPI(selectedService.id);

      message.success(`Đã xóa dịch vụ "${selectedService.name}"`);
      setIsModalOpen(false);
      setSelectedService(null);
      refetch?.();
    } catch (error) {
      message.error('Xóa thất bại');
    }
  };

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
        <Spin tip="Đang tải dữ liệu..." />
      ) : (
        <ServiceTable
          data={services}
          showAddButton
          onEdit={(id) => navigate(`/edit-ticket/${id}`)}
          onDelete={(id) => {
            const found = services.find((s) => s.service_id === id);
            if (found) handleDelete(found);
          }}
        />
      )}

      <DeleteServiceModal
        visible={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          setSelectedService(null);
        }}
        onConfirm={confirmDelete}
        serviceName={selectedService?.service_name}
      />
    </div>
  );
};

export default ServiceNotApplicable;
