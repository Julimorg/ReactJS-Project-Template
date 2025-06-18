import React, { useState } from 'react';
import DeleteTicket from './DeleteTicket';

const DeleteTicketSuccess = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDelete = () => {
    console.log('Xóa vé thành công');
    setIsModalOpen(false);
  };

  return (
    <>
      <button onClick={() => setIsModalOpen(true)}>Mở modal xóa vé</button>
      <DeleteTicket
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleDelete}
      />
      
    </>
  );
};

export default DeleteTicketSuccess;
