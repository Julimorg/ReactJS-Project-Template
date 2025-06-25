import React from 'react';
import { Modal } from 'antd';

type DeleteServiceModalProps = {
  visible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
  serviceName?: string;
};

const DeleteServiceModal: React.FC<DeleteServiceModalProps> = ({
  visible,
  onCancel,
  onConfirm,
  serviceName,
}) => {
  return (
    <Modal
      title="Xác nhận xóa"
      open={visible}
      onOk={onConfirm}
      onCancel={onCancel}
      okText="Xóa"
      cancelText="Hủy"
      okButtonProps={{ danger: true }}
    >
      <p>
        Bạn có chắc chắn muốn xóa dịch vụ <strong>{serviceName}</strong> không?
      </p>
    </Modal>
  );
};

export default DeleteServiceModal;
