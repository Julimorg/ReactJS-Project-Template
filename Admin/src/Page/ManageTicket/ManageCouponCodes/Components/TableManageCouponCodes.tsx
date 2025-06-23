import React from 'react';
import TicketTable from '@/Components/Table/TicketTable';
import { TicketData } from './TicketData'; 

const TableManageCouponCodes = () => {
  return (
    <TicketTable
      title="Danh sách quản lí vé"
      ticketData={TicketData}
      showAfterDiscount
    />
  );
};

export default TableManageCouponCodes;
