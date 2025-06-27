import React from 'react';
import { Modal } from 'antd';

type DeleteServiceModalProps = {
  visible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
  serviceName?: string;
  confirmLoading?: boolean;
};

const DeleteServiceModal: React.FC<DeleteServiceModalProps> = ({
  visible,
  onCancel,
  onConfirm,
  serviceName,
  confirmLoading = false,
}) => {
  return (
    <Modal
      title="Xác nhận khóa"
      open={visible}
      onOk={onConfirm}
      onCancel={onCancel}
      okText="Xóa"
      cancelText="Hủy"
      okButtonProps={{ danger: true }}
      confirmLoading={confirmLoading}
    >
      <p>
        Bạn có chắc chắn muốn khóa dịch vụ <strong>{serviceName}</strong> không?
      </p>
    </Modal>
  );
};

export default DeleteServiceModal;
