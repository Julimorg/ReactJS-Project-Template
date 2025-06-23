import React from 'react';
import { useNavigate } from 'react-router-dom';
import TicketTable from '@/Components/Table/TicketTable';
import { TicketData } from './TicketData';

const TableTicket = () => {
  const navigate = useNavigate();

  return (
    <TicketTable
      title="Danh sách loại vé và dịch vụ"
      ticketData={TicketData}
      addButtonText="Thêm vé mới"
      onAdd={() => {
        console.log('Thêm vé');
        navigate('/add-ticket');
      }}
      showActions
      onEdit={(ticket) => {
        console.log('Sửa vé', ticket);
        navigate(`/edit-ticket/${ticket.id}`);
      }}
      onDelete={(ticket) => {
        console.log('Xoá vé', ticket);
        navigate(`/delete-ticket/${ticket.id}`);
      }}
    />
  );
};

export default TableTicket;
