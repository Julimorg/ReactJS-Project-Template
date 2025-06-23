import React from 'react';
import { useNavigate } from 'react-router-dom';
import TicketTable from '@/Components/Table/TicketTable';
import { TicketData } from './TicketData';

const TableTicket = () => {
  const navigate = useNavigate();

  return (
    <TicketTable
      title="Danh sách vé đã giảm giá"
      ticketData={TicketData}
      showActions
      onEdit={(ticket) => {
        console.log('Chỉnh sửa', ticket);
        navigate(`/edit-voucher/${ticket.id}`);
      }}
      onDelete={(ticket) => {
        console.log('Xoá vé', ticket);
        navigate(`/delete-ticket/${ticket.id}`);
      }}
    />
  );
};

export default TableTicket;
