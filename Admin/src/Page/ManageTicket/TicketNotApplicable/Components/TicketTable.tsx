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
      showActions
      onAddRow={(ticket) => {
        console.log('Thêm mã giảm giá', ticket);
        navigate(`/add-voucher/${ticket.id}`);
      }}
      onDelete={(ticket) => {
        console.log('Xoá vé', ticket);
        navigate(`/delete-voucher/${ticket.id}`);
      }}
    />
  );
};

export default TableTicket;
