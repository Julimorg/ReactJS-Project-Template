import React from 'react';
import TableTicket from './Components/TableTicket';
import Header from '@/Components/Header/Header';
const Ticket = () => {
  return (
    <div className="p-6">
      <Header />
        <div className="flex justify-center items-center w-full h-16">
        <h1 className="text-2xl font-bold text-gray-800 text-center">
           Loại vé và dịch vụ
        </h1>
        </div>      
      <TableTicket />
    </div>
  );
};

export default Ticket;
